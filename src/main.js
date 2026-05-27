// import './assets/main.css'
import '@/assets/scss/fonts.scss'
import '@/assets/scss/style.scss'

import { createApp } from 'vue'
import App from './App.vue'
import { ref } from 'vue'

// import GlobalComponents from '@/components/global'

// import("@/components/templates/HomePage.vue");
import HomePage from '@/components/HomePage.vue';
import VueHeader from '@/components/templates/VueHeader.vue';
import VueExpItem from '@/components/templates/VueExpItem.vue';


// import { createWebHistory, createRouter } from 'vue-router'

// const routes = [
// 	{ 
// 		path: '/', 
// 		component: () => import("@/components/templates/HomePage.vue"),
// 		name: 'home',
// 	},
// 	{ 
// 		path: '/:pathMatch(.*)', 
// 		component: () => import("@/components/templates/404Page.vue"),
// 		name: '404'
// 	},
// ]

// const router = createRouter({
// 	history: createWebHistory(),
// 	routes,
// })

const app = createApp(App)

// app.use(GlobalComponents)

app.component('HomePage', HomePage);
app.component('VueHeader', VueHeader);
app.component('VueExpItem', VueExpItem);


app.mount('#app');
