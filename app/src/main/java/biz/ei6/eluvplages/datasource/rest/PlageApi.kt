package biz.ei6.eluvplages.datasource.rest

import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.POST
import retrofit2.http.Path

interface PlageApi {

    @GET("plages")
    suspend fun getPlages(): List<PlageDto>

    @POST("plages")
    suspend fun addPlage(@Body plage: PlageDto): PlageDto

    @POST("plages/{id}/toggle-favorite")
    suspend fun toggleFavorite(@Path("id") id: String): PlageDto
}
