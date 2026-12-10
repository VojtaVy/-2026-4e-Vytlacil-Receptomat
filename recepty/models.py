from django.db import models


class Surovina(models.Model):
    class Trvanlivost(models.IntegerChoices):
        VELMI_KRATKA = 1, "1–2 dny"
        KRATKA = 2, "2–7 dní"
        STREDNI = 3, "7–21 dní"
        DLOUHA = 4, "21+ dní"

    nazev = models.CharField(max_length=100, unique=True)
    trvanlivost = models.PositiveSmallIntegerField(choices=Trvanlivost.choices)

    def __str__(self):
        return self.nazev


class Recept(models.Model):
    nazev = models.CharField(max_length=150)
    doba_pripravy = models.PositiveSmallIntegerField(help_text="Doba přípravy v minutách")
    postup = models.TextField()
    suroviny = models.ManyToManyField(Surovina)

    def __str__(self):
        return self.nazev
