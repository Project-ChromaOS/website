import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Project ChromaOS',
  description: '在安卓 ARM64 硬件上运行桌面 Linux 系统 — ChromaOS 45 (Fedora 45) 与通用裸金属移植层',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['README.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/assets/logo.png' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:url', content: 'https://code002.xyz/' }],
    ['meta', { property: 'og:title', content: 'Project ChromaOS — Desktop Linux on Android ARM64 Hardware' }],
    [
      'meta',
      {
        property: 'og:description',
        content: 'ChromaOS 45 (Fedora 45 ARM64) & universal bare-metal portability layer with Linux 7.4, Mesa ChromaVK 27.0, and lossless Visor dual-boot.'
      }
    ],
    ['meta', { property: 'og:image', content: 'https://code002.xyz/assets/media/06-pc-cyberpunk-2077.jpg' }]
  ],

  themeConfig: {
    siteTitle: 'Project ChromaOS',
    logo: undefined, // Rendered cleanly via custom monochrome SVG in custom-nav-logo or title slot

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Project-ChromaOS' }
    ],

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
              }
            }
          }
        }
      }
    }
  },

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'Project ChromaOS',
      description: '在安卓 ARM64 硬件上运行桌面 Linux 系统 — ChromaOS 45 (Fedora 45) 与通用裸金属移植层',
      themeConfig: {
        nav: [
          { text: '发布', link: '/release', activeMatch: '^/release' },
          { text: '安装与构建', link: '/guide/install', activeMatch: '^/guide/' },
          { text: '设备', link: '/devices/xiaomi-piano', activeMatch: '^/devices/' },
          { text: 'Wiki', link: 'https://code002.xyz/wiki/index.php/Devices' },
          { text: '技术参考', link: '/reference/architecture', activeMatch: '^/reference/' },
          { text: '镜像源', link: 'https://repo.code002.xyz' }
        ],
        sidebar: {
          '/guide/': [
            {
              text: '指南',
              items: [
                { text: '安装 ChromaOS 45 (TWRP / Visor)', link: '/guide/install' },
                { text: '从源码构建发行版与移植包', link: '/guide/build' },
                { text: '新设备移植指南', link: '/guide/porting' }
              ]
            },
            {
              text: '更多',
              items: [
                { text: 'v45-20261222 发布说明', link: '/release' },
                { text: 'Xiaomi Pad 8 Pro (piano)', link: '/devices/xiaomi-piano' }
              ]
            }
          ],
          '/devices/': [
            {
              text: '已支持设备',
              items: [
                { text: 'Xiaomi Pad 8 Pro (piano)', link: '/devices/xiaomi-piano' }
              ]
            }
          ],
          '/reference/': [
            {
              text: '技术参考',
              items: [
                { text: '分层架构与启动流程', link: '/reference/architecture' },
                { text: '开源仓库与软件源', link: '/reference/repositories' }
              ]
            }
          ],
          '/release': [
            {
              text: '版本发布',
              items: [
                { text: 'ChromaOS 45 OOBE (v45-20261222)', link: '/release' },
                { text: '安装指南', link: '/guide/install' },
                { text: 'Xiaomi Pad 8 Pro 实机与硬件', link: '/devices/xiaomi-piano' }
              ]
            }
          ]
        },
        outline: { level: [2, 3], label: '本页内容' },
        docFooter: { prev: '上一页', next: '下一页' },
        lastUpdated: { text: '最后更新于' },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '菜单',
        darkModeSwitchLabel: '外观',
        langMenuLabel: '切换语言',
        footer: {
          message:
            '基于 <a href="https://github.com/Project-ChromaOS/website/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MITNC-1.0</a> 许可协议发布 · 软件包镜像（<a href="https://repo.code002.xyz" target="_blank" rel="noopener noreferrer">repo.code002.xyz</a>）由 <a href="https://www.jtti.cc" target="_blank" rel="noopener noreferrer">Jtti</a> 赞助提供。',
          copyright: 'Copyright © Project ChromaOS · <a href="https://code002.xyz">code002.xyz</a> · QQ 交流群：1092274657'
        }
      }
    },

    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'Project ChromaOS',
      description: 'Run Desktop Linux on Android ARM64 Hardware — ChromaOS 45 (Fedora 45) & Bare-Metal Portability Layer',
      themeConfig: {
        nav: [
          { text: 'Release', link: '/en/release', activeMatch: '^/en/release' },
          { text: 'Guide', link: '/en/guide/install', activeMatch: '^/en/guide/' },
          { text: 'Devices', link: '/en/devices/xiaomi-piano', activeMatch: '^/en/devices/' },
          { text: 'Wiki', link: 'https://code002.xyz/wiki/index.php/Devices' },
          { text: 'Reference', link: '/en/reference/architecture', activeMatch: '^/en/reference/' },
          { text: 'Mirror', link: 'https://repo.code002.xyz' }
        ],
        sidebar: {
          '/en/guide/': [
            {
              text: 'Guides',
              items: [
                { text: 'Install ChromaOS 45 (TWRP / Visor)', link: '/en/guide/install' },
                { text: 'Build Distro & Portability Images', link: '/en/guide/build' },
                { text: 'New Device Porting Guide', link: '/en/guide/porting' }
              ]
            },
            {
              text: 'More',
              items: [
                { text: 'v45-20261222 Release Notes', link: '/en/release' },
                { text: 'Xiaomi Pad 8 Pro (piano)', link: '/en/devices/xiaomi-piano' }
              ]
            }
          ],
          '/en/devices/': [
            {
              text: 'Supported Devices',
              items: [
                { text: 'Xiaomi Pad 8 Pro (piano)', link: '/en/devices/xiaomi-piano' }
              ]
            }
          ],
          '/en/reference/': [
            {
              text: 'Reference',
              items: [
                { text: 'Architecture & Boot Sequence', link: '/en/reference/architecture' },
                { text: 'Repositories & Mirror', link: '/en/reference/repositories' }
              ]
            }
          ],
          '/en/release': [
            {
              text: 'Releases',
              items: [
                { text: 'ChromaOS 45 OOBE (v45-20261222)', link: '/en/release' },
                { text: 'Install Guide', link: '/en/guide/install' },
                { text: 'Xiaomi Pad 8 Pro Hardware', link: '/en/devices/xiaomi-piano' }
              ]
            }
          ]
        },
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        lastUpdated: { text: 'Last updated' },
        footer: {
          message:
            'Released under the <a href="https://github.com/Project-ChromaOS/website/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MITNC-1.0</a> License · Package mirror (<a href="https://repo.code002.xyz" target="_blank" rel="noopener noreferrer">repo.code002.xyz</a>) is sponsored by <a href="https://www.jtti.cc" target="_blank" rel="noopener noreferrer">Jtti</a>.',
          copyright: 'Copyright © Project ChromaOS · <a href="https://code002.xyz">code002.xyz</a> · QQ Group: 1092274657'
        }
      }
    }
  }
})
