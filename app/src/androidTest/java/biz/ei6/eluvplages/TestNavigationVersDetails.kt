package biz.ei6.eluvplages

import androidx.activity.ComponentActivity
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import biz.ei6.eluvplages.domain.Plage
import biz.ei6.eluvplages.screens.DetailsPlageScreenContent
import biz.ei6.eluvplages.screens.ListePlageScreenContent

import org.junit.Rule
import org.junit.Test

class ListeVersDetailsTest {

    @get:Rule
    val composeRule = createAndroidComposeRule<ComponentActivity>()

    @Test
    fun clickOnItem_opensDetailsScreen() {
        val p1 = Plage.DEFAULT.copy(id = "1", nom = "Plage A", lieu = "Nice")
        val p2 = Plage.DEFAULT.copy(id = "2", nom = "Plage B", lieu = "Cannes")

        composeRule.setContent {

            val selected = remember { mutableStateOf<Plage?>(null) }

            if (selected.value == null) {
                  ListePlageScreenContent(
                    plages = listOf(p1, p2),
                    onEventClick = { selected.value = it }
                )
            } else {
                DetailsPlageScreenContent(current = selected.value!!)
            }
        }

        // Clique sur l’item ID=2
        composeRule.onNodeWithTag("plage_item_2")
            .assertExists()
            .performClick()

        // Vérifie qu’on est sur l’écran détail
        composeRule.onNodeWithTag("details_title")
            .assertExists()
            .assertTextEquals("Plage B")
    }
}