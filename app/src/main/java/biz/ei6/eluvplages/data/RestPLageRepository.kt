package biz.ei6.eluvplages.data

import biz.ei6.eluvplages.datasource.rest.PlageApi
import biz.ei6.eluvplages.datasource.rest.toDomain
import biz.ei6.eluvplages.datasource.rest.toDto
import biz.ei6.eluvplages.domain.Plage
import biz.ei6.eluvplages.presentation.PlageRepository
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

class RestPlageRepository(
    private val api: PlageApi
) : PlageRepository {

    private val _plages = MutableStateFlow<List<Plage>>(emptyList())
    override val plages: Flow<List<Plage>> = _plages.asStateFlow()

    override suspend fun init() {
        refresh()
    }

    suspend fun refresh() {
        val remote = api.getPlages().map { it.toDomain() }
        _plages.value = remote
    }

    override suspend fun toggleFavorite(id: String) {
        val updated = api.toggleFavorite(id).toDomain()

        _plages.update { list ->
            list.map { if (it.id == id) updated else it }
        }
    }

    override suspend fun add(plage: Plage) {
        val created = api.addPlage(plage.toDto()).toDomain()
        _plages.update { it + created }
    }
}
