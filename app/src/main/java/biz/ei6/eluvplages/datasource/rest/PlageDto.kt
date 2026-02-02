package biz.ei6.eluvplages.datasource.rest

import biz.ei6.eluvplages.domain.Plage
import biz.ei6.eluvplages.domain.PlageType
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable

@Serializable
data class PlageDto(
    val id: String,
    val nom: String,
    val description: String,
    val type: String, // "Sable" / "Galets" / "Roche" (selon ton API)
    val largeur: Double,
    val longueur: Double,
    val latitude: Double,
    val longitude: Double,
    val lieu: String,
    val url: String,
    @SerialName("isFavorite") val isFavorite: Boolean = false,
    val thumbImageUrl: List<String> = emptyList(),
    val featuredImageUrl: String? = null
)

fun PlageDto.toDomain(): Plage =
    Plage(
        id = id,
        nom = nom,
        description = description,
        type = runCatching { PlageType.valueOf(type) }.getOrElse { PlageType.Sable },
        largeur = largeur,
        longueur = longueur,
        latitude = latitude,
        longitude = longitude,
        lieu = lieu,
        url = url,
        isFavorite = isFavorite,
        thumbImageUrl = thumbImageUrl,
        featuredImageUrl = featuredImageUrl
    )
fun Plage.toDto(): PlageDto =
    PlageDto(
        id = id,
        nom = nom,
        description = description,
        type = type.name,
        largeur = largeur,
        longueur = longueur,
        latitude = latitude,
        longitude = longitude,
        lieu = lieu,
        url = url,
        isFavorite = isFavorite,
        thumbImageUrl = thumbImageUrl,
        featuredImageUrl = featuredImageUrl
    )
