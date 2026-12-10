from django.shortcuts import render

from .models import Recept, Surovina


def index(request):
    recepty = Recept.objects.order_by("nazev").prefetch_related("suroviny")
    skupiny = {
        hodnota: {"nazev": nazev, "suroviny": []}
        for hodnota, nazev in Surovina.Trvanlivost.choices
    }

    for surovina in Surovina.objects.order_by("nazev"):
        skupiny[surovina.trvanlivost]["suroviny"].append(surovina)

    return render(request, "index.html", {"recepty": recepty, "skupiny": skupiny.values()})
