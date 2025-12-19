import {defineStore} from "pinia";
import {ref} from "vue";
import {Progress} from "@/models/progress.models";
import {useWebsocketStore} from "@/stores/websocket.store";

export const useGameDataStore = defineStore('game-data', () => {

    const websocketStore = useWebsocketStore()

    const progress = ref<Progress[]>([
        {name: "etcs", value: 0, decimalPlaces: 0, label: "ETCs"},
        {name: "note", value: 1, decimalPlaces: 1, label: "Note"},
        {name: "messages", value: 0, decimalPlaces: 0, label: "Messages"},
        {name: "char-count", value: 0, decimalPlaces: 0, label: "Zeichen"},
    ])

    const evenLog = ref<string[]>([])

    let gameLoopId: null | NodeJS.Timeout = null


    const start = () => {
        gameLoopId ??= setInterval(() => {
            progress.value.find((item) => item.name == "etcs").value += 5
            progress.value.find((item) => item.name == "note").value += 1
        }, 5000)

        websocketStore.connect()
    }

    const stop = () => {
        if (gameLoopId != null) {
            clearInterval(gameLoopId)
        }
    }

    const addEventLogMessage = (message: string) => {
        evenLog.value.push(message)
        if (evenLog.value.length > 9) {
            evenLog.value.shift()
        }
        progress.value.find((item) => item.name == "messages").value += 1
        progress.value.find((item) => item.name == "char-count").value += message.length
    }

    return {
        // State
        progress,
        evenLog,

        // Actions
        start,
        stop,
        addEventLogMessage
    }

})