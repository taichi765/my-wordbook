<script lang="ts" setup>
const headWordInput = useTemplateRef("head-word");
const descriptionText = ref<string>("");
const originUrlText = ref<string>("");

const open = ref<boolean>(false);

const emit = defineEmits<{
  (e: "submit", headWord: string, description: string, source: string): void;
}>();

defineShortcuts({
  n: () => {
    open.value = true;
  },
});
</script>
<template>
  <UModal title="新しい単語" v-model:open="open" @after:enter="">
    <UButton label="追加" icon="i-lucide-plus" @click="open = true">
      <template #trailing>
        <UKbd value="n" />
      </template>
    </UButton>
    <template #body>
      <UForm
        class="flex flex-col gap-2"
        @submit="
          $emit('submit', headWordInput?.inputRef?.value ?? '', descriptionText, originUrlText)
        "
      >
        <UFormField label="見出し語" required orientation="horizontal" name="head-word">
          <UInput ref="head-word"
        /></UFormField>
        <UFormField label="意味・補足" orientation="horizontal"
          ><UTextarea v-model="descriptionText"
        /></UFormField>
        <UFormField label="見かけたところ" orientation="horizontal"
          ><UTextarea v-model="originUrlText"
        /></UFormField>

        <UButton type="submit" label="追加" class="w-fit self-end" />
      </UForm>
    </template>
  </UModal>
</template>
