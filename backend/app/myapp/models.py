from django.db import models

# Create your models here.

from django.urls import reverse # Used in get_absolute_url() to get URL for specified ID

from django.db.models import UniqueConstraint # Constrains fields to unique values
from django.db.models.functions import Lower # Returns lower cased value of field
from django.core.validators import RegexValidator, MinValueValidator, MaxValueValidator
from django.utils import timezone

from decimal import Decimal



    

import uuid # Required for unique instances

class Customer(models.Model):
    customer_id = models.UUIDField(primary_key=True, default=uuid.uuid4,
                                   help_text="Unique id for this particular customer.")
    first_name = models.CharField(max_length=200,
                                  validators=[RegexValidator(regex=r'^[A-Za-z ]+$', message="Special characters are not allowed.")])
    last_name = models.CharField(max_length=200, 
                                 validators=[RegexValidator(regex=r'^[A-Za-z ]+$', message="Special characters are not allowed.")])
    phone_number = models.CharField(max_length=20)

    def __str__(self):
        return f'{self.first_name}, {self.last_name}'

    class Meta:
        ordering = ['last_name', 'first_name']

class Orders(models.Model):

    class Status(models.TextChoices):
            UNPAID = ('unpaid', 'Unpaid')
            PAID = ('paid', 'Paid')
    order_id = models.UUIDField(primary_key=True, default=uuid.uuid4,
                                 help_text="Unique id for that order.")
    customer_id = models.ForeignKey('Customer', on_delete=models.PROTECT)
    # sets the default time to the current time | db_index makes it easier to search by time
    ordered_at = models.DateTimeField(default=timezone.now, db_index=True)
    status = models.CharField(max_length = 10, choices=Status.choices, default=Status.UNPAID)

    def __str__(self):
        return f'Order #{self.pk}'

    class Meta:
        db_table = 'orders'
        ordering = ['-ordered_at']


class Order_Item(models.Model):
    order_item_id = models.UUIDField(primary_key=True, default=uuid.uuid4,
                                     help_text="Unique id for that order item.")
    order_id = models.ForeignKey('Orders', on_delete=models.CASCADE)
    variant_id = models.ForeignKey('Menu_Item_Variant', on_delete=models.PROTECT)
    quantity = models.IntegerField(validators = [MinValueValidator(1), MaxValueValidator(20)])
    unit_price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal("0.00"))])

    def __str__(self):
        return f'Order item #{self.pk}'

    

class Menu_Item_Variant(models.Model):
    variant_id = models.UUIDField(primary_key=True, default=uuid.uuid4)
    item = models.ForeignKey('Menu_Item', on_delete=models.CASCADE)
    variant_name = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal("0.00"))])

    def __str__(self):
        return f"{self.item.item_name} - {self.variant_name} (£{self.price})"
    class Meta:
            constraints=[
                models.UniqueConstraint(fields=['item', 'variant_name'], name='unique_variant_per_item'),
                models.CheckConstraint(condition=models.Q(price__gte=0), name='price_greater_or_equal_to_zero'),
            ]

class Menu_Item(models.Model):
    item_id = models.UUIDField(primary_key=True, default=uuid.uuid4)
    item_name = models.CharField(max_length=200, 
                                 validators=[RegexValidator(regex=r'^[A-Za-z ]+$', message='Special characters are banned.')])
    category = models.CharField(max_length=200, default="Standard")

    def __str__(self):
        return f'Name: {self.item_name}'

    class Meta:
        ordering = ['item_name']


