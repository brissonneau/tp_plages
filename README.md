"# tp_plages" 

git log --oneline pour avoir tous les commits



Pour lancer le serveur REST local :
    utiliser node
    cd node
    npm install
    npm start
    
    Le serveur écoute sur le port 8080
    Trace des GET et POST

Diagramme Mermaid de l'étape avec fichier :

```mermaid
classDiagram

%% =======================
%% DOMAIN
%% =======================
class Plage {
    +id: Int
    +nom: String
    +description: String
    +imageUrl: String
}

%% =======================
%% PRESENTATION
%% =======================
class PlageRepository {
    <<interface>>
    +getPlages(): List~Plage~
    +getPlageById(id: Int): Plage
    +addPlage(plage: Plage)
}

class PlageVM {
    -repository: PlageRepository
    +plages: StateFlow~List~Plage~~
    +selectPlage(id: Int)
    +addPlage(plage: Plage)
}

PlageVM --> PlageRepository
PlageRepository --> Plage

%% =======================
%% DATA
%% =======================
class InMemoryPlageRepository {
    -plages: MutableList~Plage~
}

class FilePlageRepository {
    -fileHelper: FileHelper
}

class FileHelper {
    +readFromFile(): List~Plage~
    +writeToFile(plages: List~Plage~~)
}

InMemoryPlageRepository ..|> PlageRepository
FilePlageRepository ..|> PlageRepository
FilePlageRepository --> FileHelper

%% =======================
%% DI
%% =======================
class AppModule {
    +providePlageRepository(): PlageRepository
}

AppModule --> PlageRepository

%% =======================
%% ANDROID / UI LAYER
%% =======================
class MainActivity {
    +onCreate()
}

class MyApp

class Screen {
    <<sealed>>
}

class AppNav3
class ListePlageScreen
class DetailsPlageScreen

MainActivity --> PlageVM
AppNav3 --> Screen
ListePlageScreen --> PlageVM
DetailsPlageScreen --> PlageVM
MyApp --> AppModule
    
