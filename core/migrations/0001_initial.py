from django.db import migrations, models


class Migration(migrations.Migration):

    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name='Product',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('name', models.CharField(max_length=160)),
                ('category', models.CharField(choices=[('pet', 'PET'), ('hdpe', 'HDPE')], default='pet', max_length=10)),
                ('image', models.ImageField(blank=True, null=True, upload_to='products/')),
                ('summary', models.TextField(blank=True)),
                ('capacities', models.CharField(blank=True, help_text='e.g. 250 ml, 500 ml, 1 L', max_length=160)),
                ('neck_finish', models.CharField(blank=True, help_text='e.g. 28 mm PCO 1881', max_length=120)),
                ('resin_grade', models.CharField(blank=True, help_text='e.g. Food-Grade Virgin PET', max_length=160)),
                ('lead_time', models.CharField(blank=True, help_text='e.g. 5-7 Business Days', max_length=120)),
                ('is_active', models.BooleanField(default=True)),
                ('display_order', models.PositiveIntegerField(default=0)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
            ],
            options={
                'ordering': ['display_order', 'name'],
            },
        ),
        migrations.CreateModel(
            name='QuoteInquiry',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('name', models.CharField(max_length=120)),
                ('phone', models.CharField(max_length=40)),
                ('email', models.EmailField(blank=True, max_length=254)),
                ('company_volume', models.CharField(blank=True, max_length=255)),
                ('status', models.CharField(choices=[('new', 'New'), ('contacted', 'Contacted'), ('quoted', 'Quoted'), ('closed', 'Closed')], default='new', max_length=20)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
            ],
            options={
                'verbose_name_plural': 'Quote inquiries',
                'ordering': ['-created_at'],
            },
        ),
    ]
