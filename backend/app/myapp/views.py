from django.shortcuts import render, HttpResponse
from .models import Menu_Item, Customer
from .serializers import MenuItemSerializer

from rest_framework.generics import ListAPIView

# Create your views here.
def home(request):
    return HttpResponse("hello world!")

def index(request):
    """View function for home page of site"""

    num_items = Menu_Item.objects.all().count()

    # The all() is implied by default
    num_customers = Customer.objects.count()

    context = {
        'num_items': num_items,
        'num_customers': num_customers,
    }
    # Render the html template with the data in the context variable
    return render(request, 'index.html', context=context)

class MenuList(ListAPIView):
    queryset = (
        Menu_Item.objects
        .order_by('category', 'item_name')
        .prefetch_related('menu_item_variant_set')
    )
    serializer_class = MenuItemSerializer