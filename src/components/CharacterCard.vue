<script setup>
defineProps({
    character: {
        type: Object,
        required: true,
    },
});
</script>

<template>
    <div class="card character-card">
        <div class="card-image">
            <figure class="image is-4by3">
                <img
                    :src="character.image"
                    :alt="`${character.name} from Rick and Morty`"
                    loading="lazy"
                />
            </figure>
        </div>

        <div class="card-content">
            <h2 class="title is-4 character-name">
                {{ character.name }}
            </h2>

            <p class="character-status">
                <span
                    class="status-indicator"
                    :class="character.status.toLowerCase()"
                ></span>
                {{ character.status }} - {{ character.species }}
            </p>

            <div class="character-info">
                <p class="info-label">Gender</p>
                <p>{{ character.gender }}</p>

                <p class="info-label">Origin</p>
                <p>{{ character.origin.name }}</p>

                <p class="info-label">Last known location</p>
                <p>{{ character.location.name }}</p>
            </div>
        </div>
    </div>
</template>