from rest_framework import serializers
from produccion.models import audio, podcast, cancion, genero, contiene, artista, crea

class AudioSerializer(serializers.ModelSerializer):
    class Meta:
        model = audio
        fields = '__all__'

class PodcastSerializer(serializers.ModelSerializer):
    class Meta:
        model = podcast
        fields = '__all__'

class CancionSerializer(serializers.ModelSerializer):
    class Meta:
        model = cancion
        fields = '__all__'

class GeneroSerializer(serializers.ModelSerializer):
    class Meta:
        model = genero
        fields = '__all__'

class ContieneSerializer(serializers.ModelSerializer):
    class Meta:
        model = contiene
        fields = '__all__'

class ArtistaSerializer(serializers.ModelSerializer):
    class Meta:
        model = artista
        fields = '__all__'

class CreaSerializer(serializers.ModelSerializer):
    class Meta:
        model = crea
        fields = '__all__'
