import {defineStore} from "pinia";
import {ref} from "vue";
import {useGameDataStore} from "@/stores/game-data.store";

export const useWebsocketStore = defineStore('websocket', () => {

    const gameDataStore = useGameDataStore()

    const isConnected = ref(false)
    let webSocket: WebSocket | null = null

    const connect = () => {
        if (webSocket && webSocket.readyState === WebSocket.OPEN) {
            console.log("Already connected")
            return
        }

        webSocket = new WebSocket("wss://irc-ws.chat.twitch.tv")


        webSocket.onopen = () => {
            console.log("Connected")
            isConnected.value = true

            connectToChat('nooreax')
        }

        webSocket.onmessage = (event) => {
            gameDataStore.addEventLogMessage(event.data)
        }
        webSocket.onerror = (error) => {
            console.error("WebSocket error observed:", error)
            isConnected.value = false
        }
    }

    const sendToWebsocket = (message: string) => {
        if (isConnected.value === false) {
            return
        }
        webSocket?.send(message)
    }

    const connectToChat = (name: string) => {
        sendToWebsocket(`CAP REQ :twitch.tv/tags twitch.tv/commands`)
        sendToWebsocket(`PASS SCHMOOPIIE`)
        sendToWebsocket(`NICK justinfan2759`)
        sendToWebsocket(`USER justinfan2759 8 * :justinfan2759`)
        sendToWebsocket(`JOIN #${name}`)
    };

    return {
        isConnected,

        connect,
        sendToWebsocket
    }
})
