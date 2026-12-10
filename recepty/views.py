from django.shortcuts import render

from .models import Recept


def index(request):
    recepty = Recept.objects.order_by("nazev").prefetch_related("suroviny")
    return render(request, "index.html", {"recepty": recepty})
