from rest_framework import serializers

from .models import Menu_Item, Menu_Item_Variant

class VariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Menu_Item_Variant
        fields = ['variant_id', 'variant_name', 'price']

class MenuItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = Menu_Item
        fields = ['item_id', 'item_name', 'category']

class MenuItemSerializer(serializers.ModelSerializer):
    variants = VariantSerializer(source='menu_item_variant_set', many=True, read_only=True)
    class Meta:
        model = Menu_Item
        fields = ['item_id', 'item_name', 'category', 'variants']