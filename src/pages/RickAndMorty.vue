<script setup>
import axios from 'axios';
import { ref, watch, onMounted, onUnmounted } from 'vue';
import CharacterCard from '../components/CharacterCard.vue';

const characters = ref([]);

const info = ref({
    count: 0,
    pages: 0,
    next: null,
    prev: null,
});

const currentPage = ref(1);
const searchValue = ref('');
const loading = ref(false);
const error = ref('');

let searchTimeout = null;
let abortController = null;

async function getCharacters(reset = false) {
    if (loading.value && !reset) return;
    if (!reset && !info.value.next) return;

    if (reset) {
        abortController?.abort();
        characters.value = [];
        currentPage.value = 1;
        error.value = '';
    }

    const page = reset ? 1 : currentPage.value + 1;

    abortController = new AbortController();
    const controller = abortController;

    loading.value = true;
    error.value = '';

    try {
        const response = await axios.get(
            'https://rickandmortyapi.com/api/character',
            {
                params: {
                    page,
                    name: searchValue.value.trim(),
                },
                signal: controller.signal,
            }
        );

        if (controller !== abortController) return;

        if (reset) {
            characters.value = response.data.results;
        } else {
            characters.value.push(...response.data.results);
        }

        info.value = response.data.info;
        currentPage.value = page;

    } catch (err) {
        if (axios.isCancel(err)) return;

        if (controller !== abortController) return;

        if (err.response?.status === 404) {
            characters.value = [];
            info.value = {
                count: 0,
                pages: 0,
                next: null,
                prev: null,
            };
        } else {
            error.value = 'Characters could not be loaded. Please try again.';
        }
    } finally {
        if (controller === abortController) {
            loading.value = false;
        }
    }
}

function searchCharacters() {
    clearTimeout(searchTimeout);
    getCharacters(true);
}

watch(searchValue, () => {
    clearTimeout(searchTimeout);

    searchTimeout = setTimeout(() => {
        getCharacters(true);
    }, 500);
});

function handleScroll() {
    const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 200;

    if (nearBottom && info.value.next && !loading.value) {
        getCharacters();
    }
}

onMounted(() => {
    getCharacters(true);
    window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
    clearTimeout(searchTimeout);
    abortController?.abort();
    window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
    <div class="field has-addons">
        <div class="control is-expanded">
            <input
                v-model="searchValue"
                class="input"
                type="text"
                placeholder="Search Rick and Morty characters..."
                @keyup.enter="searchCharacters"
            />
        </div>

        <div class="control">
            <button
                class="button is-info"
                @click="searchCharacters"
                :disabled="loading"
            >
                Search
            </button>
        </div>
    </div>

    <p v-if="error" class="notification is-danger">
        {{ error }}
    </p>

    <div v-if="!characters.length && !loading && !error" class="notification is-warning">
        No characters found.
    </div>

    <div class="columns is-multiline">
        <div
            class="column is-3"
            v-for="character in characters"
            :key="character.id"
        >
            <CharacterCard :character="character" />
        </div>
    </div>

    <div v-if="loading" class="has-text-centered my-5">
        <p>Loading Rick and Morty characters...</p>
    </div>
</template>