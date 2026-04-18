from django.http import HttpResponse

def index(request):
    return HttpResponse("Hello, world. Your'are the polls index.")