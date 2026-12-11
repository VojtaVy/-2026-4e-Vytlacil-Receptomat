from django.contrib import admin

from .models import Recept, Surovina


admin.site.site_header = "Správa Receptomatu"


@admin.register(Surovina)
class SurovinaAdmin(admin.ModelAdmin):
    list_display = ("nazev", "trvanlivost")
    list_filter = ("trvanlivost",)
    search_fields = ("nazev",)


@admin.register(Recept)
class ReceptAdmin(admin.ModelAdmin):
    list_display = ("nazev", "doba_pripravy")
    search_fields = ("nazev",)
    filter_horizontal = ("suroviny",)
