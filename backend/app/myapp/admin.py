from django.contrib import admin

from .models import Customer, Menu_Item, Menu_Item_Variant, Order_Item, Orders


class VariantInline(admin.TabularInline):
    model = Menu_Item_Variant
    fields = ("variant_name", "price")
    extra = 1


class OrderItemInline(admin.TabularInline):
    model = Order_Item
    fields = ("variant_id", "quantity", "unit_price")
    autocomplete_fields = ("variant_id",)
    extra = 1


class CustomerOrderInline(admin.TabularInline):
    model = Orders
    fields = ("order_id", "ordered_at")
    readonly_fields = ("order_id", "ordered_at")
    extra = 0
    can_delete = False
    show_change_link = True

    def has_add_permission(self, request, obj=None):
        return False


@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    list_display = ("first_name", "last_name", "phone_number")
    search_fields = ("first_name", "last_name", "phone_number")
    readonly_fields = ("customer_id",)
    inlines = (CustomerOrderInline,)


@admin.register(Menu_Item)
class MenuItemAdmin(admin.ModelAdmin):
    list_display = ("item_name", "category", "variant_list")
    list_filter = ("category",)
    search_fields = ("item_name", "category")
    readonly_fields = ("item_id",)
    inlines = (VariantInline,)

    def get_queryset(self, request):
        return super().get_queryset(request).prefetch_related("menu_item_variant_set")

    @admin.display(description="Variants")
    def variant_list(self, obj):
        variants = obj.menu_item_variant_set.all()
        return ", ".join(f"{v.variant_name} (£{v.price})" for v in variants) or "-"


@admin.register(Menu_Item_Variant)
class MenuItemVariantAdmin(admin.ModelAdmin):
    list_display = ("item", "variant_name", "price")
    list_select_related = ("item",)
    list_filter = ("item__category",)
    search_fields = ("variant_name", "item__item_name")
    autocomplete_fields = ("item",)
    readonly_fields = ("variant_id",)
    ordering = ("item__item_name", "price")


@admin.register(Orders)
class OrdersAdmin(admin.ModelAdmin):
    list_display = ("order_id", "customer_id", "ordered_at", "total", "status")
    list_select_related = ("customer_id",)
    list_filter = ("ordered_at",)
    search_fields = ("customer_id__first_name", "customer_id__last_name")
    autocomplete_fields = ("customer_id",)
    readonly_fields = ("order_id",)
    inlines = (OrderItemInline,)

    def get_queryset(self, request):
        return super().get_queryset(request).prefetch_related("order_item_set")

    @admin.display(description="Total")
    def total(self, obj):
        total = sum(line.quantity * line.unit_price for line in obj.order_item_set.all())
        return f"£{total:.2f}"


@admin.register(Order_Item)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ("order_id", "variant_id", "quantity", "unit_price")
    list_select_related = ("order_id", "variant_id__item")
    search_fields = ("variant_id__variant_name", "variant_id__item__item_name")
    autocomplete_fields = ("order_id", "variant_id")
    readonly_fields = ("order_item_id",)