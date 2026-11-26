import { mergeConfig } from 'vite'

/**
 * @type {import('rollup').ExternalOption}
 */
export const external = [/^@duplicis\/(?!components|assets).*/, /^svelte(?:\/|$)/]

/**
 * @param {import('rollup').InputOption} entry
 * @returns {import('vite').Plugin}
 */
export const duplicis = (entry) => ({
  name: 'vite:duplicis',
  config: (config) => {
    return mergeConfig(
      /** @type {import('vite').UserConfig} */ ({
        build: {
          cssTarget: 'chrome130',
          lib: {
            entry,
            formats: ['es'],
          },
          rollupOptions: { external },
        },
      }),
      config,
    )
  },
  resolveId: (id) => {
    if (external.some((e) => (e instanceof RegExp ? e.test(id) : e === id))) {
      return { id, external: true }
    }
  },
})

export default duplicis
