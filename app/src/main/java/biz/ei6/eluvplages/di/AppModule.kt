package biz.ei6.eluvplages.di


import biz.ei6.eluvplages.data.RestPlageRepository
import biz.ei6.eluvplages.data.RoomPlageRepository
import biz.ei6.eluvplages.datasource.room.AppDatabase
import biz.ei6.eluvplages.datasource.room.DatabaseProvider
import biz.ei6.eluvplages.datasource.rest.ApiModule
import biz.ei6.eluvplages.datasource.rest.PlageApi
import biz.ei6.eluvplages.presentation.PlageRepository

import org.koin.dsl.module
import org.koin.core.module.dsl.viewModel

import biz.ei6.eluvplages.presentation.PlageVM
import biz.ei6.eluvplages.presentation.ProfileVM


val appModule = module {

    // DB (singleton)
    single { DatabaseProvider.get(get()) }

    // DAO (optionnel mais propre)
    single { get<AppDatabase>().plageDao() }


    // --- API REST ---
    single<PlageApi> {
        // Émulateur Android => 10.0.2.2 = le PC
        ApiModule.createPlageApi("http://10.0.2.2:8080/")
    }

    // --- Repository ---
    val useRest = true

    single<PlageRepository> {
        if (useRest) RestPlageRepository(get())
        else RoomPlageRepository(get())
    }


    viewModel { PlageVM(get()) }
    viewModel { ProfileVM(get()) } //viewModel { ProfileVM(get<Application>()) }
}


