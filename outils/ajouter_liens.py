"""Pose dans un fichier d'espace (.grist) les colonnes de lien que les widgets proposent dans Réglages › Données,
pour qu'un espace importé soit relié d'emblée : un nom saisi en texte retrouve sa fiche de l'annuaire, une structure
saisie en texte sa fiche de Structures, une adresse la fiche de la personne, une valeur de liste la ligne de sa table.
Mêmes formules que commun/donnees.js (grist-reunion, grist-consultation, grist-management). Rien n'est retiré ni renommé :
le texte d'origine est gardé, et une colonne n'est ajoutée que si sa source et sa cible existent.
Ajoute aussi l'origine « Idée issue d'une consultation » aux choix de Projets.Origine (bouton « Lancer un projet »).
Usage : python3 ajouter_liens.py fichier.grist [fichier.grist…]"""
import json, sqlite3, sys


def f_personne(src):
    return (f'nom = (${src} or "").strip().lower()\nif not nom:\n  return None\n'
            'for p in Personnes.all:\n  if (p.Nom or "").strip().lower() == nom:\n    return p\nreturn None')


def f_liste(src):
    return ('import re\n'
            f'noms = [x.strip().lower() for x in re.split(r"[,;\\n]", ${src} or "") if x.strip()]\n'
            'if not noms:\n  return None\nindex = {}\n'
            'for p in Personnes.all:\n  k = (p.Nom or "").strip().lower()\n  if k and k not in index:\n    index[k] = p.id\n'
            'ids = [index[n] for n in noms if n in index]\nreturn ids or None')


def f_structure(src):
    return (f'v = (${src} or "").strip().lower()\nif not v:\n  return None\n'
            'for s in Structures.all:\n  if v in ((s.Nom or "").strip().lower(), (s.Sigle or "").strip().lower()):\n    return s\nreturn None')


def f_email(src):
    return (f'e = (${src} or "").strip().lower()\nif not e:\n  return None\n'
            'for p in Personnes.all:\n  if (p.Email or "").strip().lower() == e:\n    return p\nreturn None')


def f_valeur(src, cible, col):
    return (f'v = (${src} or "").strip().lower()\nif not v:\n  return None\n'
            f'for x in {cible}.all:\n  if (x.{col} or "").strip().lower() == v:\n    return x\nreturn None')


# Pas de lien pour Sollicitations.Suivie_par (espace accompagnement) : la personne qui suit est un agent du service,
# alors que Personnes y recense les contacts qui sollicitent le service.
# (table, colonne créée, type, table cible, colonne affichée, colonne source, formule, colonnes requises [(table, col)])
LIENS = [
    ('Points', 'Porteur_fiche', 'Ref:Personnes', 'Personnes', 'Nom', 'Porteur', f_personne('Porteur'), []),
    ('Actions_reunion', 'Responsable_fiche', 'Ref:Personnes', 'Personnes', 'Nom', 'Responsable', f_personne('Responsable'), []),
    ('Reunions', 'Animation_fiche', 'Ref:Personnes', 'Personnes', 'Nom', 'Animation', f_personne('Animation'), []),
    ('Reunions', 'Secretariat_fiche', 'Ref:Personnes', 'Personnes', 'Nom', 'Secretariat', f_personne('Secretariat'), []),
    ('Reunions', 'Participants_fiches', 'RefList:Personnes', 'Personnes', 'Nom', 'Participants', f_liste('Participants'), []),
    ('Reunions', 'Excuses_fiches', 'RefList:Personnes', 'Personnes', 'Nom', 'Excuses', f_liste('Excuses'), []),
    ('Actions_reunion', 'Projet', 'Ref:Projets', 'Projets', 'Titre', 'Reunion', '$Reunion.Projet', [('Reunions', 'Projet')]),
    ('Signalements', 'Responsable_fiche', 'Ref:Personnes', 'Personnes', 'Nom', 'Responsable', f_personne('Responsable'), []),
    ('Signalements', 'Signale_par_fiche', 'Ref:Personnes', 'Personnes', 'Nom', 'Signale_par', f_personne('Signale_par'), []),
    ('Meteo', 'Saisi_par_fiche', 'Ref:Personnes', 'Personnes', 'Nom', 'Saisi_par', f_personne('Saisi_par'), []),
    ('Propositions', 'Auteur_fiche', 'Ref:Personnes', 'Personnes', 'Nom', 'Auteur', f_personne('Auteur'), []),
    ('Propositions', 'Structure_fiche', 'Ref:Structures', 'Structures', 'Nom', 'Structure', f_structure('Structure'), []),
    ('Votants', 'Personne_fiche', 'Ref:Personnes', 'Personnes', 'Nom', 'Email', f_email('Email'), [('Personnes', 'Email')]),
    # Listes de choix d'un formulaire public reliées à la ligne de leur table (même espace)
    ('Satisfaction', 'Offre_fiche', 'Ref:Offre', 'Offre', 'titre', 'Offre', f_valeur('Offre', 'Offre', 'titre'), []),
    ('Retours', 'Groupe_fiche', 'Ref:Groupes', 'Groupes', 'Nom', 'Groupe', f_valeur('Groupe', 'Groupes', 'Nom'), []),
    ('Reunions', 'Groupe_fiche', 'Ref:Groupes', 'Groupes', 'Nom', 'Instance', f_valeur('Instance', 'Groupes', 'Nom'), []),
]
ORIGINE = "Idée issue d'une consultation"


def main(chemin):
    c = sqlite3.connect(chemin)
    q = lambda s, a=(): c.execute(s, a).fetchall()
    one = lambda s, a=(): c.execute(s, a).fetchone()
    nid = lambda t: (one(f'select max(id) from {t}')[0] or 0) + 1

    def table(t):
        return one('select id, rawViewSectionRef, recordCardViewSectionRef from _grist_Tables where tableId=?', (t,))

    def col(t, cc):
        tb = table(t)
        return one('select id from _grist_Tables_column where parentId=? and colId=?', (tb[0], cc)) if tb else None

    def ajouter(t, colid, typ, formule, est_formule, sqltype, display=0, visible=0, champ=True):
        tb = table(t)
        cid = nid('_grist_Tables_column')
        c.execute(f'ALTER TABLE "{t}" ADD COLUMN "{colid}" {sqltype}')
        c.execute('insert into _grist_Tables_column (id,parentId,parentPos,colId,type,widgetOptions,isFormula,formula,label,description,untieColIdFromLabel,summarySourceCol,displayCol,visibleCol,rules,reverseCol,recalcWhen,recalcDeps) '
                  'values (?,?,?,?,?,?,?,?,?,?,0,0,?,?,NULL,0,0,NULL)', (cid, tb[0], cid, colid, typ, '', est_formule, formule, colid, '', display, visible))
        if champ:
            for s in (tb[1], tb[2]):
                if s:
                    fid = nid('_grist_Views_section_field')
                    c.execute("insert into _grist_Views_section_field (id,parentId,parentPos,colRef,width,widgetOptions,displayCol,visibleCol,filter,rules) values (?,?,?,?,0,'',0,0,'',NULL)", (fid, s, fid, cid))
        return cid

    ajouts = []
    for t, colid, typ, cible, aff, src, formule, requis in LIENS:
        if not table(t) or not table(cible) or not col(t, src) or col(t, colid) or not col(cible, aff):
            continue
        if any(not col(a, b) for a, b in requis):
            continue
        liste = typ.startswith('RefList')
        cid = ajouter(t, colid, typ, formule, 1, 'TEXT DEFAULT NULL' if liste else 'INTEGER DEFAULT 0')
        existantes = {r[0] for r in q('select colId from _grist_Tables_column where parentId=?', (table(t)[0],))}
        nom, k = 'gristHelper_Display', 2
        while nom in existantes:
            nom = f'gristHelper_Display{k}'; k += 1
        h = ajouter(t, nom, 'Any', f'${colid}.{aff}', 1, 'BLOB', champ=False)
        c.execute('update _grist_Tables_column set displayCol=?, visibleCol=? where id=?', (h, col(cible, aff)[0], cid))
        ajouts.append(f'{t}.{colid}')
    # Origine « Idée issue d'une consultation » pour les projets
    o = col('Projets', 'Origine')
    if o:
        wo = one('select widgetOptions from _grist_Tables_column where id=?', (o[0],))[0] or '{}'
        try:
            d = json.loads(wo)
        except ValueError:
            d = {}
        ch = d.get('choices') or []
        if ch and ORIGINE not in ch:
            ch.insert(len(ch) - 1 if ch[-1] == 'Autre' else len(ch), ORIGINE)
            d['choices'] = ch
            c.execute('update _grist_Tables_column set widgetOptions=? where id=?', (json.dumps(d, ensure_ascii=False), o[0]))
            ajouts.append('Projets.Origine (+ choix)')
    c.commit()
    c.execute('VACUUM')
    c.close()
    print(chemin, ':', ', '.join(ajouts) or 'rien à faire')


if __name__ == '__main__':
    for f in sys.argv[1:]:
        main(f)
