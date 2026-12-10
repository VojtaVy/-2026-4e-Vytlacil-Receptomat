from django.shortcuts import render

from .models import Recept, Surovina


def index(request):
    recepty = Recept.objects.order_by("nazev").prefetch_related("suroviny")
    suroviny = Surovina.objects.order_by("nazev")
    return render(request, "index.html", {"recepty": recepty, "suroviny": suroviny})
