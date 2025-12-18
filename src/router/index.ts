import {createRouter, createWebHistory, Router} from "vue-router";
import GameView from "@/views/GameView.vue";
import HomeView from "@/views/HomeView.vue";

const router: Router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView,
        },
        {
            path: '/game',
            name: 'game',
            component: GameView,
        },
    ]
});

export default router;