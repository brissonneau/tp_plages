package biz.ei6.eluvplages.presentation

import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.snapshots.SnapshotStateList
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import biz.ei6.eluvplages.domain.Plage
import biz.ei6.eluvplages.screens.Screen
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class PlageVM (
    private val repo: PlageRepository
) : ViewModel() {
    val backStack: SnapshotStateList<Screen> = mutableStateListOf(Screen.Home)

    fun push(screen: Screen) {
        backStack.add(screen)
    }

    fun pop(): Boolean {
        // retourne true si on a effectivement pop
        return if (backStack.size > 1) {
            backStack.removeAt(backStack.lastIndex)
            true
        } else {
            false
        }
    }

    fun goTop(tab: Screen) {
        backStack.clear()
        backStack.add(tab)
    }

    /**
     * État observable de la liste des plages exposé par le `ViewModel`.
     *
     * Cette propriété convertit `repo.plages`, qui est un `Flow<List<Plage>>`,
     * en `StateFlow<List<Plage>>` grâce à [stateIn].
     *
     * `repo.plages` provient du repository, lui-même alimenté par Room :
     * - Room observe la table `plage`
     * - toute modification de cette table déclenche l'émission d'une nouvelle liste
     * - le repository relaie ce flux au `ViewModel`
     *
     * Le `Flow` d'origine est un flux froid :
     * - il ne produit des valeurs que lorsqu'il est collecté
     * - il ne possède pas forcément de valeur immédiatement disponible
     *
     * La conversion en `StateFlow` permet :
     * - de conserver la dernière valeur émise
     * - d'accéder à la valeur courante via [StateFlow.value]
     * - d'exposer un état adapté à l'UI, notamment avec `collectAsState()`
     *
     * La stratégie [SharingStarted.WhileSubscribed] avec un délai de 5000 ms signifie que
     * le flux amont reste collecté tant qu'il existe au moins un observateur. Lorsque
     * l'observation s'arrête, la collecte est maintenue pendant 5 secondes avant d'être annulée.
     *
     * La valeur initiale est une liste vide, en attendant la première émission provenant de Room.
     */

    val plages  : StateFlow<List<Plage>> =
        repo.plages.stateIn(scope = viewModelScope,
            started = kotlinx.coroutines.flow.SharingStarted.WhileSubscribed(5000),
            initialValue = emptyList())

    fun toggleFavorite(id: String) {
        viewModelScope.launch { repo.toggleFavorite(id) }
    }

    fun add(plage: Plage) {
        viewModelScope.launch { repo.add(plage) }
    }

    init {
        viewModelScope.launch { repo.init()}
    }
}