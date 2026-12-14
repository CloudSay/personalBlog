import { defineConfig } from 'vitepress'

const siteUrl = 'https://cloudsay.github.io'
const baseUrl = '/personalBlog/'
const defaultDescription =
  'cloudSay 的个人技术博客：前端工程、数据结构与算法、小程序以及 AI 应用实践。'

export default defineConfig({
  lang: 'zh-CN',
  base: baseUrl,
  title: 'cloudSay',
  description: defaultDescription,
  sitemap: { hostname: siteUrl + baseUrl },
  head: [
    ['link', { rel: 'icon', href: baseUrl + 'favicon.ico' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'cloudSay' }],
    ['meta', { property: 'og:image', content: siteUrl + baseUrl + 'assets/img/logo.png' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],
  transformHead({ pageData }) {
    const relPath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '.html')
    const pageUrl = siteUrl + baseUrl + relPath
    const title = pageData.title
    const description = pageData.description || defaultDescription
    return [
      ['link', { rel: 'canonical', href: pageUrl }],
      ['meta', { property: 'og:title', content: title ? `${title} | cloudSay` : 'cloudSay' }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: pageUrl }],
    ]
  },
  themeConfig: {
    logo: '/assets/img/logo.png',
    nav: [
      { text: '首页', link: '/' },
      { text: '小程序', link: '/mp/' },
      {
        text: '面试',
        items: [
          { text: '前端相关', link: '/frontend/' },
          { text: '计算机基础知识相关', link: '/computerLiteracy/' },
        ],
      },
      { text: '数据结构分类', link: '/dataStructure/' },
      { text: '算法分类', link: '/algorithm/' },
      { text: 'JavaScript', link: '/JavaScript/' },
      { text: '学习', link: '/Career/' },
      { text: 'AI', link: '/AI/' },
    ],
    sidebar: {
      '/AI/': [
        {
          text: 'AI',
          items: [
            '/AI/',
            '/AI/transformer',
            '/AI/llm-inference',
            '/AI/prompt-engineering',
            '/AI/rag',
            '/AI/agent',
            '/AI/ai-coding',
          ],
        },
      ],
      '/frontend/': [
        {
          text: '前端',
          items: [
            '/frontend/',
            '/frontend/browser',
            '/frontend/performance',
            '/frontend/safety',
            '/frontend/framework',
            '/frontend/vue',
            '/frontend/react',
          ],
        },
      ],
      '/computerLiteracy/': [
        {
          text: '计算机通识',
          items: [
            '/computerLiteracy/',
            '/computerLiteracy/dataStruct',
            '/computerLiteracy/algorithm',
            '/computerLiteracy/git',
          ],
        },
      ],
      '/mp/': ['/mp/'],
      '/Career/': ['/Career/'],
      '/JavaScript/': [
        '/JavaScript/',
        '/JavaScript/手动实现call、apply、bind',
        '/JavaScript/EventEmitter',
        '/JavaScript/防抖',
        '/JavaScript/节流',
        '/JavaScript/浅拷贝和深拷贝',
        '/JavaScript/数组去重、扁平、最值',
        '/JavaScript/数组乱序-洗牌算法',
        '/JavaScript/函数柯里化',
        '/JavaScript/手动实现JSONP',
        '/JavaScript/模拟实现promise',
        '/JavaScript/手动实现ES5继承',
        '/JavaScript/手动实现instanceof',
        '/JavaScript/基于Promise的ajax封装',
        '/JavaScript/单例模式',
        '/JavaScript/异步循环打印',
        '/JavaScript/图片懒加载',
      ],
      '/algorithm/': [
        '/algorithm/',
        {
          text: '查找',
          items: [
            '/algorithm/查找/查找',
            '/algorithm/查找/二维数组查找',
            '/algorithm/查找/旋转数组的最小数字',
            '/algorithm/查找/在排序数组中查找数字',
          ],
        },
        {
          text: 'DFS和BFS',
          items: ['/algorithm/DFS和BFS/DFS和BFS'],
        },
        {
          text: '递归和循环',
          items: [
            '/algorithm/递归和循环/递归',
            '/algorithm/递归和循环/斐波拉契数列',
            '/algorithm/递归和循环/跳台阶',
            '/algorithm/递归和循环/变态跳台阶',
            '/algorithm/递归和循环/矩形覆盖',
          ],
        },
        {
          text: '分治',
          items: ['/algorithm/分治/数组中的逆序对'],
        },
        {
          text: '回溯算法',
          items: [
            '/algorithm/回溯算法/回溯算法',
            '/algorithm/回溯算法/二叉树中和为某一值的路径',
            '/algorithm/回溯算法/字符串的排列',
            '/algorithm/回溯算法/和为sum的n个数',
            '/algorithm/回溯算法/矩阵中的路径',
            '/algorithm/回溯算法/机器人的运动范围',
            '/algorithm/回溯算法/N皇后问题',
            '/algorithm/回溯算法/N皇后问题2',
          ],
        },
        {
          text: '排序',
          items: [
            '/algorithm/排序/复杂度',
            '/algorithm/排序/排序',
            '/algorithm/排序/插入排序',
            '/algorithm/排序/堆排序',
            '/algorithm/排序/归并排序',
            '/algorithm/排序/快速排序',
            '/algorithm/排序/冒泡排序',
            '/algorithm/排序/选择排序',
          ],
        },
        {
          text: '数学运算',
          items: [
            '/algorithm/数学运算/1+2+3+...+n',
            '/algorithm/数学运算/不用加减乘除做加法',
            '/algorithm/数学运算/丑数',
            '/algorithm/数学运算/二进制中1的个数',
            '/algorithm/数学运算/数值的整数次方',
            '/algorithm/数学运算/数组中只出现一次的数字',
            '/algorithm/数学运算/整数中1出现的次数',
            '/algorithm/数学运算/字符串转换成整数',
          ],
        },
        {
          text: '动态规划',
          items: [
            '/algorithm/动态规划/动态规划',
            '/algorithm/动态规划/最小路径和',
            '/algorithm/动态规划/打家劫舍',
          ],
        },
        {
          text: '贪心算法',
          items: [
            '/algorithm/贪心算法/贪心算法',
            '/algorithm/贪心算法/分发饼干',
          ],
        },
      ],
      '/dataStructure/': [
        '/dataStructure/',
        {
          text: '二叉树',
          items: [
            '/dataStructure/二叉树/二叉树',
            '/dataStructure/二叉树/二叉树的基本操作',
            '/dataStructure/二叉树/二叉树的中序遍历',
            '/dataStructure/二叉树/二叉树的前序遍历',
            '/dataStructure/二叉树/二叉树的后序遍历',
            '/dataStructure/二叉树/重建二叉树',
            '/dataStructure/二叉树/对称的二叉树',
            '/dataStructure/二叉树/二叉树的镜像',
            '/dataStructure/二叉树/二叉搜索树的第k个节点',
            '/dataStructure/二叉树/二叉搜索树的后序遍历',
            '/dataStructure/二叉树/二叉树的最大深度',
            '/dataStructure/二叉树/二叉树的最小深度',
            '/dataStructure/二叉树/平衡二叉树',
            '/dataStructure/二叉树/二叉树中和为某一值的路径',
            '/dataStructure/二叉树/二叉搜索树与双向链表',
            '/dataStructure/二叉树/序列化二叉树',
            '/dataStructure/二叉树/二叉树的下一个节点',
            '/dataStructure/二叉树/树的子结构',
          ],
        },
        {
          text: '链表',
          items: [
            '/dataStructure/链表/链表',
            '/dataStructure/链表/从尾到头打印链表',
            '/dataStructure/链表/反转链表',
            '/dataStructure/链表/复杂链表的复制',
            '/dataStructure/链表/合并两个排序的链表',
            '/dataStructure/链表/链表倒数第k个节点',
            '/dataStructure/链表/链表中环的入口节点',
            '/dataStructure/链表/两个链表的第一个公共节点',
            '/dataStructure/链表/圈圈中最后剩下的数字',
            '/dataStructure/链表/删除链表中的节点or重复的节点',
          ],
        },
        {
          text: '数组',
          items: [
            '/dataStructure/数组/数组',
            '/dataStructure/数组/把数组排成最小的数',
            '/dataStructure/数组/第一个只出现一次的字符',
            '/dataStructure/数组/调整数组顺序使奇数位于偶数前面',
            '/dataStructure/数组/构建乘积数组',
            '/dataStructure/数组/和为S的连续正整数序列',
            '/dataStructure/数组/和为S的两个数字',
            '/dataStructure/数组/连续子数组的最大和',
            '/dataStructure/数组/两数之和',
            '/dataStructure/数组/扑克牌顺子',
            '/dataStructure/数组/三数之和',
            '/dataStructure/数组/数组中出现次数超过数组长度一半的数字',
            '/dataStructure/数组/数组中的逆序对',
            '/dataStructure/数组/顺时针打印矩阵',
            '/dataStructure/数组/四数之和',
            '/dataStructure/数组/在排序数组中查找数字',
          ],
        },
        {
          text: '堆',
          items: [
            '/dataStructure/堆/堆',
            '/dataStructure/堆/堆的基本操作',
            '/dataStructure/堆/数据流中的中位数',
            '/dataStructure/堆/最小的k个数',
          ],
        },
        {
          text: '哈希表',
          items: ['/dataStructure/哈希表/哈希表'],
        },
        {
          text: '栈和队列',
          items: [
            '/dataStructure/栈和队列/栈和队列',
            '/dataStructure/栈和队列/包含min函数的栈',
            '/dataStructure/栈和队列/滑动窗口的最大值',
            '/dataStructure/栈和队列/用两个栈实现队列',
            '/dataStructure/栈和队列/栈的压入弹出序列',
          ],
        },
        {
          text: '字符串',
          items: [
            '/dataStructure/字符串/表示数值的字符串',
            '/dataStructure/字符串/替换空格',
            '/dataStructure/字符串/正则表达式匹配',
            '/dataStructure/字符串/字符串的排列',
            '/dataStructure/字符串/字符串翻转',
            '/dataStructure/字符串/字符流中第一个不重复的字符',
          ],
        },
      ],
    },
    outline: { level: [2, 3] },
    lastUpdated: true,
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/CloudSay/personalBlog' },
    ],
    editLink: {
      pattern: 'https://github.com/CloudSay/personalBlog/edit/master/docs/:path',
      text: '帮助我们改善此页面！',
    },
    footer: {
      message: 'MIT Licensed',
      copyright: 'Copyright © 2019-present cloundSay',
    },
  },
})
