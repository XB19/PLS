from datetime import date

from django.core.management.base import BaseCommand

from content.models import Article, JobOffer

ARTICLES = [
    dict(
        slug="ouverture-depot-gpl-lome",
        meta="Janvier 2025 · Actualité",
        title="Ouverture officielle du dépôt GPL PLS à Lomé",
        excerpt="PLS inaugure son dépôt de stockage de propane et butane, renforçant l'offre GPL au Togo.",
        image="https://images.unsplash.com/photo-1784915478051-0ea1342a00bc",
        published_at=date(2025, 1, 15),
        body="\n\n".join([
            "Power & Liquids Storage (PLS) a procédé à l'inauguration officielle de son dépôt de stockage de gaz de pétrole liquéfié (GPL) à Lomé, une étape majeure dans le renforcement de l'offre énergétique au Togo.",
            "Conçu selon les normes internationales API 2510 et EN 13645, le dépôt dispose d'une capacité de stockage de 1 200 m³ dédiée au butane, avec des installations de surveillance HSE de dernière génération.",
            "Cette ouverture permet à PLS de sécuriser l'approvisionnement des revendeurs et distributeurs de bouteilles de gaz sur le Grand Lomé, avec des livraisons quotidiennes, avant une extension progressive vers l'intérieur du pays.",
        ]),
    ),
    dict(
        slug="formation-hse-equipe",
        meta="Février 2025 · Sécurité",
        title="Formation HSE : notre équipe renforce ses compétences",
        excerpt="Retour sur la session de formation annuelle HSE du personnel du dépôt PLS.",
        image="https://images.unsplash.com/photo-1730584474428-83f3cfc20a73",
        published_at=date(2025, 2, 10),
        body="\n\n".join([
            "Chaque année, l'ensemble du personnel du dépôt PLS suit une session de formation HSE (Hygiène, Sécurité, Environnement) portant sur la manipulation du GPL, la prévention des fuites et les procédures d'intervention d'urgence.",
            "Cette formation couvre notamment l'utilisation des capteurs de gaz, le contrôle de pression sur les cuves et le protocole en quatre étapes : détection, confinement, intervention, rapport.",
            "Objectif affiché : zéro accident, zéro fuite, zéro incident environnemental sur l'ensemble des opérations du dépôt.",
        ]),
    ),
    dict(
        slug="extension-zone-plateaux",
        meta="Mars 2025 · Distribution",
        title="PLS étend sa zone de distribution dans la région des Plateaux",
        excerpt="Nouveaux corridors de livraison GPL ouverts dans la région des Plateaux et vers l'intérieur du Togo.",
        image="https://images.unsplash.com/photo-1772266870513-a72c931af033",
        published_at=date(2025, 3, 8),
        body="\n\n".join([
            "PLS annonce l'ouverture de nouveaux corridors de livraison de GPL vers la région des Plateaux, renforçant sa présence au-delà du Grand Lomé et de la Région Maritime.",
            "Cette extension s'inscrit dans la stratégie de PLS de desservir l'ensemble du territoire togolais, avec des livraisons programmées vers les Plateaux, la région Centrale, Kara et les Savanes selon la demande.",
            "Les revendeurs et distributeurs de ces zones peuvent désormais passer commande directement auprès de l'équipe commerciale de PLS.",
        ]),
    ),
    dict(
        slug="propane-ou-butane-choisir",
        meta="Avril 2025 · Produits",
        title="Propane ou butane : comment choisir pour votre activité ?",
        excerpt="Guide pratique pour choisir le bon gaz selon votre usage : industriel, commercial ou domestique.",
        image="https://images.unsplash.com/photo-1777823703825-52c932765ac8",
        published_at=date(2025, 4, 22),
        body="\n\n".join([
            "Le choix entre propane et butane dépend principalement de l'usage : le butane, plus économique, convient parfaitement à la consommation domestique et aux petits commerces, tandis que le propane s'adapte mieux aux usages industriels et aux environnements soumis à de basses températures.",
            "Le butane présente une pression de vapeur plus basse et une évaporation moins performante sous 0°C, ce qui le rend particulièrement adapté à un usage en intérieur dans des conditions climatiques tempérées comme celles du Togo.",
            "L'équipe commerciale de PLS accompagne chaque client dans le choix du produit et du volume adaptés à son activité.",
        ]),
    ),
    dict(
        slug="accord-sonabhy",
        meta="Mai 2025 · Partenariat",
        title="PLS signe un accord de distribution avec SONABHY",
        excerpt="Nouveau partenariat stratégique pour renforcer l'approvisionnement en GPL dans la sous-région ouest-africaine.",
        image="https://images.unsplash.com/photo-1759044271138-6d2c871dd8ef",
        published_at=date(2025, 5, 6),
        body="\n\n".join([
            "PLS a conclu un accord de distribution stratégique avec la SONABHY (Société Nationale Burkinabè des Hydrocarbures), afin de renforcer l'approvisionnement en GPL dans la sous-région ouest-africaine.",
            "Ce partenariat permet d'optimiser les flux logistiques entre le dépôt de Lomé et les marchés voisins, dans le cadre des accords contractuels d'export encadrant les livraisons vers le Burkina Faso.",
            "Il illustre la volonté de PLS de consolider sa position de fournisseur GPL de référence en Afrique de l'Ouest.",
        ]),
    ),
    dict(
        slug="export-butane-benin",
        meta="Mai 2025 · Distribution",
        title="Premier export de butane vers le Bénin : une étape clé pour PLS",
        excerpt="PLS franchit une nouvelle étape avec son premier contrat d'exportation de butane vers le marché béninois.",
        image="https://images.unsplash.com/photo-1764231502962-a246b3fca4e3",
        published_at=date(2025, 5, 28),
        body="\n\n".join([
            "PLS a réalisé son premier contrat d'exportation de butane vers le marché béninois, une étape importante dans le développement de ses activités à l'export.",
            "Cette opération s'inscrit dans le cadre des accords contractuels encadrant les livraisons vers les pays voisins du Togo : Ghana, Bénin et Burkina Faso.",
            "PLS entend poursuivre le développement de ces corridors d'export sous-région, en s'appuyant sur l'infrastructure et l'expertise du groupe PGS.",
        ]),
    ),
]

JOBS = [
    dict(title="Opérateur de dépôt GPL", job_type="CDI · Temps plein", location="Lomé, Togo",
         description="Vous assurez la manipulation des équipements de stockage et supervisez les opérations de chargement et déchargement du butane en toute sécurité."),
    dict(title="Technicien HSE / Sécurité industrielle", job_type="CDI · Temps plein", location="Lomé, Togo",
         description="Vous veillez à l'application des normes HSE sur le dépôt, réalisez les inspections de sécurité et formez les équipes aux procédures d'urgence."),
    dict(title="Chauffeur poids lourd (matières dangereuses)", job_type="CDI · Temps plein", location="Grand Lomé & Région Maritime",
         description="Vous assurez le transport du GPL vers nos clients dans le respect des règles de sécurité. Certification ADR ou équivalente exigée."),
    dict(title="Commercial / Chargé de clientèle", job_type="CDI · Temps plein", location="Lomé, Togo",
         description="Vous développez et fidélisez le portefeuille de clients industriels, commerciaux et distributeurs GPL de PLS."),
    dict(title="Comptable / Administratif", job_type="CDI · Temps plein", location="Lomé, Togo",
         description="Vous gérez la comptabilité générale, le suivi administratif et les obligations fiscales du dépôt."),
    dict(title="Ingénieur génie chimique / mécanique", job_type="CDI · Temps plein", location="Lomé, Togo",
         description="Vous assurez le suivi technique des installations et la maintenance préventive des équipements de stockage GPL."),
]


class Command(BaseCommand):
    help = "Charge les actualités et offres d'emploi déjà présentes sur le site vitrine."

    def handle(self, *args, **options):
        created_articles = 0
        for data in ARTICLES:
            _, created = Article.objects.get_or_create(slug=data["slug"], defaults=data)
            created_articles += int(created)

        created_jobs = 0
        for data in JOBS:
            _, created = JobOffer.objects.get_or_create(title=data["title"], defaults=data)
            created_jobs += int(created)

        self.stdout.write(self.style.SUCCESS(
            f"{created_articles} actualité(s) et {created_jobs} offre(s) d'emploi créées."
        ))
