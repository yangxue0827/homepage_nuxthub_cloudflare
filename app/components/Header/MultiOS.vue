<script lang="ts">
import { tv } from 'tailwind-variants'
import type { AppConfig } from '@nuxt/schema'
import type { ButtonProps, DrawerProps, ModalProps, SlideoverProps } from '@nuxt/ui'
import _appConfig from '#build/app.config'
//import theme from '#build/ui-pro/header'

const theme = {
  slots: {
    root: "bg-[var(--ui-bg)]/75 backdrop-blur border-b-0 border-[var(--ui-border)] sticky top-0 z-50",
    container: "flex items-center justify-between gap-3 h-[var(--ui-header-height)] ",
    left: "md:flex-1 flex items-center gap-1.5",
    center: "hidden md:flex",
    right: "flex items-center justify-end md:flex-1 gap-1.5",
    title: "shrink-1 font-bold text-xl text-[var(--ui-text-highlighted)] flex items-end gap-1.5",
    toggle: "md:hidden",
    content: "md:hidden",
    overlay: "md:hidden",
    header: "",
    body: "p-4 sm:p-6 overflow-y-auto "
  },
  variants: {
    toggleSide: {
      left: {
        toggle: "-ms-1.5"
      },
      right: {
        toggle: "-me-1.5"
      }
    }
  }
};

const appConfigHeader = _appConfig as AppConfig & { ui: { header: Partial<typeof theme> } }

const header = tv({ extend: tv(theme), ...(appConfigHeader.ui?.header || {}) })

type HeaderMode = 'modal' | 'slideover' | 'drawer'
type HeaderMenu<T> = T extends 'modal' ? ModalProps : T extends 'slideover' ? SlideoverProps : T extends 'drawer' ? DrawerProps : never

export interface HeaderProps<T> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'header'
   */
  as?: any
  title?: string
  to?: string
  /**
   * The mode of the header menu.
   * @defaultValue 'modal'
   */
  mode?: T
  /**
   * The props for the header menu component.
   */
  menu?: HeaderMenu<T>
  /**
   * Customize the toggle button to open the header menu displayed when the `content` slot is used.
   * `{ color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   */
  toggle?: ButtonProps
  /**
   * The side to render the toggle button on.
   * @defaultValue 'right'
   */
  toggleSide?: 'left' | 'right'
  class?: any
  ui?: Partial<typeof header.slots>
}

export interface HeaderSlots {
  title(props?: {}): any
  left(props?: {}): any
  default(props?: {}): any
  right(props?: {}): any
  toggle(props?: {}): any
  top(props?: {}): any
  bottom(props?: {}): any
  content(props?: {}): any
}
</script>

<script setup lang="ts" generic="T extends HeaderMode">
import { computed, watch, toRef } from 'vue'
import { Primitive } from 'reka-ui'
import { defu } from 'defu'
import { createReusableTemplate } from '@vueuse/core'
import { useAppConfig, useRoute } from '#imports'
import { USlideover, UModal, UDrawer } from '#components'
import { getSlotChildrenText } from './utils'

const props = withDefaults(defineProps<HeaderProps<T>>(), {
  as: 'header',
  mode: 'drawer' as never,
  toggleSide: 'right',
  to: '/',
  title: ''
})
const slots = defineSlots<HeaderSlots>()

const open = defineModel<boolean>('open')

const route = useRoute()
const appConfig = useAppConfig()
const [DefineLeftTemplate, ReuseLeftTemplate] = createReusableTemplate()
const [DefineRightTemplate, ReuseRightTemplate] = createReusableTemplate()
const [DefineToggleTemplate, ReuseToggleTemplate] = createReusableTemplate()

const ariaLabel = computed(() => (props.title || (slots.title && getSlotChildrenText(slots.title())) || 'Nuxt UI Pro').trim())

watch(() => route.fullPath, () => {
  open.value = false
})

const ui = computed(() => header({
  toggleSide: props.toggleSide
}))

const Menu = computed(() => ({
  slideover: USlideover,
  modal: UModal,
  drawer: UDrawer
})[props.mode as HeaderMode])

const menuProps = toRef(() => defu(props.menu, props.mode === 'modal' ? { fullscreen: true, transition: false } : {}) as HeaderMenu<T>)
</script>

<template>
  <DefineToggleTemplate>
    <slot name="toggle" :open="open">
      <UButton
        v-if="!!slots.content"
        color="neutral"
        variant="ghost"
        :aria-label="`${open ? 'Close' : 'Open'} menu`"
        :icon="open ? appConfig.ui.icons.close : appConfig.ui.icons.menu"
        v-bind="typeof toggle === 'object' ? toggle : undefined"
        :class="ui.toggle({ class: props.ui?.toggle })"
        @click="open = !open"
      />
    </slot>
  </DefineToggleTemplate>

  <DefineLeftTemplate>
    <div :class="ui.left({ class: props.ui?.left })">
      <ReuseToggleTemplate v-if="toggleSide === 'left'" />

      <slot name="left">
        <ULink :to="to" :aria-label="ariaLabel" :class="ui.title({ class: props.ui?.title })">
          <slot name="title">
            {{ title }}
          </slot>
        </ULink>
      </slot>
    </div>
  </DefineLeftTemplate>

  <DefineRightTemplate>
    <div :class="ui.right({ class: props.ui?.right })">
      <slot name="right" />

      <ReuseToggleTemplate v-if="toggleSide === 'right'" />
    </div>
  </DefineRightTemplate>

  <Primitive :as="as" :class="ui.root({ class: [props.class, props.ui?.root] })">
    <slot name="top" />

    <UContainer :class="ui.container({ class: props.ui?.container })">
      <ReuseLeftTemplate />

      <div :class="ui.center({ class: props.ui?.center })">
        <slot />
      </div>

      <ReuseRightTemplate />
    </UContainer>

    <slot name="bottom" />
  </Primitive>

  <Menu
    v-if="!!slots.content"
    v-model:open="open"
    v-bind="menuProps"
    :ui="{
      overlay: ui.overlay({ class: props.ui?.overlay }),
      content: ui.content({ class: props.ui?.content })
    }"
  >
    <template #content>
      <div v-if="mode !== 'drawer'" :class="ui.header({ class: props.ui?.header })">
        <UContainer :class="ui.container({ class: props.ui?.container })">
          <ReuseLeftTemplate />

          <ReuseRightTemplate />
        </UContainer>
      </div>

      <div :class="ui.body({ class: props.ui?.body })">
        <slot name="content" />
      </div>
    </template>
  </Menu>
</template>
