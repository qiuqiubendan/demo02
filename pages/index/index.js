const { syncCustomTabBar } = require('../../utils/tabbar')
const { recommendedCategories } = require('../../utils/shop-data')

let live2DRuntime = null

Page({
  welcomeTimer: null,
  hideWelcomeTimer: null,
  live2DStateTimer: null,
  live2DInitialized: false,
  live2DReady: false,
  live2DRenderCanvas: null,
  live2DAnimationFrameId: 0,
  live2DRenderTimer: null,
  live2DLoopRunning: false,
  live2DDelegate: null,
  live2DManager: null,

  data: {
    heroTitle: '欢迎光临',
    heroSubtitle: '现在可以在五个主页面之间切换。',
    storeSectionTitle: '精选分类',
    storeSectionCaption: '热门行业入口',
    welcomeBubbleClass: '',
    welcomeText: '你好，欢迎光临',
    digitalHumanReady: false,
    digitalHumanError: false,
    digitalHumanStatusText: '数字人加载中',
    categories: recommendedCategories
  },

  onCategoryTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: '/pages/shop-detail/shop-detail?id=' + id
    })
  },

  startDigitalHumanSequence() {
    this.clearDigitalHumanTimers()
    this.setData({
      welcomeBubbleClass: ''
    })

    this.welcomeTimer = setTimeout(() => {
      this.setData({
        welcomeBubbleClass: 'digital-human-bubble--visible'
      })
    }, 1500)

    this.hideWelcomeTimer = setTimeout(() => {
      this.setData({
        welcomeBubbleClass: ''
      })
    }, 4800)
  },

  clearDigitalHumanTimers() {
    if (this.welcomeTimer) {
      clearTimeout(this.welcomeTimer)
      this.welcomeTimer = null
    }

    if (this.hideWelcomeTimer) {
      clearTimeout(this.hideWelcomeTimer)
      this.hideWelcomeTimer = null
    }
  },

  setupLive2DEnvironment() {
    const globalScope = Function('return this')()

    if (!globalScope.window) {
      globalScope.window = {}
    }

    if (!globalScope.document) {
      globalScope.document = {
        currentScript: null
      }
    }

    if (!globalScope.navigator) {
      globalScope.navigator = {
        userAgent: 'miniprogram'
      }
    }

    if (!globalScope.global) {
      globalScope.global = globalScope
    }
  },

  loadLive2DRuntime() {
    if (live2DRuntime) {
      return live2DRuntime
    }

    this.setupLive2DEnvironment()
    live2DRuntime = require('../../utils/live2d/live2d-runtime')
    return live2DRuntime
  },

  updateDigitalHumanStatus(statusText, hasError = false) {
    this.setData({
      digitalHumanReady: !hasError && this.live2DReady,
      digitalHumanError: hasError,
      digitalHumanStatusText: statusText
    })
  },

  startLive2DStateMonitor() {
    if (this.live2DStateTimer) {
      clearInterval(this.live2DStateTimer)
    }

    const stateMap = {
      0: '数字人准备资源中',
      1: '数字人加载模型中',
      2: '数字人等待模型中',
      3: '数字人加载表情中',
      4: '数字人等待表情中',
      5: '数字人加载物理中',
      6: '数字人等待物理中',
      7: '数字人加载姿态中',
      8: '数字人等待姿态中',
      16: '数字人加载动作中',
      17: '数字人等待动作中',
      20: '数字人加载纹理中',
      21: '数字人等待纹理中',
      22: '数字人待命中'
    }

    this.live2DStateTimer = setInterval(() => {
      if (!this.live2DManager || typeof this.live2DManager.getModel !== 'function') {
        return
      }

      const model = this.live2DManager.getModel(0)
      if (!model || typeof model._state === 'undefined') {
        return
      }

      const nextStatus = stateMap[model._state]
      if (nextStatus) {
        this.updateDigitalHumanStatus(nextStatus)
      }

      if (model._state === 22) {
        clearInterval(this.live2DStateTimer)
        this.live2DStateTimer = null
      }
    }, 500)
  },

  startLive2DRenderLoop() {
    if (!this.live2DReady || !this.live2DRenderCanvas || this.live2DLoopRunning) {
      return
    }

    this.live2DLoopRunning = true

    const renderFrame = () => {
      if (!this.live2DLoopRunning || !this.live2DRenderCanvas || !this.live2DDelegate) {
        return
      }

      this.live2DDelegate.run()
      if (typeof this.live2DRenderCanvas.requestAnimationFrame === 'function') {
        this.live2DAnimationFrameId = this.live2DRenderCanvas.requestAnimationFrame(renderFrame)
      } else {
        this.live2DRenderTimer = setTimeout(renderFrame, 16)
      }
    }

    renderFrame()
  },

  stopLive2DRenderLoop() {
    this.live2DLoopRunning = false

    if (
      this.live2DRenderCanvas &&
      this.live2DAnimationFrameId &&
      typeof this.live2DRenderCanvas.cancelAnimationFrame === 'function'
    ) {
      this.live2DRenderCanvas.cancelAnimationFrame(this.live2DAnimationFrameId)
    }

    this.live2DAnimationFrameId = 0
    if (this.live2DRenderTimer) {
      clearTimeout(this.live2DRenderTimer)
      this.live2DRenderTimer = null
    }
  },

  playLive2DMotion(motionIndex = 0) {
    if (!this.live2DManager || typeof this.live2DManager.motion1 !== 'function') {
      return
    }

    try {
      this.live2DManager.motion1(motionIndex, 2, () => {})
    } catch (error) {
      console.warn('live2d motion failed', error)
    }
  },

  onDigitalHumanLoadFailed(error) {
    console.warn('digital human init failed', error)
    this.live2DInitialized = false
    this.live2DReady = false
    this.stopLive2DRenderLoop()
    this.updateDigitalHumanStatus('数字人加载失败，当前已切换为静态占位', true)
  },

  initDigitalHuman() {
    if (this.live2DInitialized) {
      if (this.live2DReady) {
        this.startLive2DRenderLoop()
      }

      return
    }

    this.live2DInitialized = true
    this.updateDigitalHumanStatus('数字人加载中')

    try {
      const runtime = this.loadLive2DRuntime()
      const { LAppDelegate, LAppLive2DManager } = runtime
      const delegate = LAppDelegate.getInstance()

      this.live2DDelegate = delegate
      delegate.initialize(() => {
        this.live2DManager = LAppLive2DManager.getInstance()

        wx.createSelectorQuery()
          .select('#myCanvas')
          .node((res) => {
            if (!res || !res.node) {
              this.onDigitalHumanLoadFailed(new Error('canvas node not found'))
              return
            }

            this.live2DRenderCanvas = res.node
            this.live2DReady = true
            this.updateDigitalHumanStatus('数字人待命中')
            this.startLive2DStateMonitor()
            this.startLive2DRenderLoop()
            this.playLive2DMotion(0)
          })
          .exec()
      })
    } catch (error) {
      this.onDigitalHumanLoadFailed(error)
    }
  },

  onReady() {
    this.initDigitalHuman()
  },

  onShow() {
    syncCustomTabBar(this, 0)
    if (typeof wx.nextTick === 'function') {
      wx.nextTick(() => {
        this.initDigitalHuman()
        this.startDigitalHumanSequence()
      })
      return
    }

    this.initDigitalHuman()
    this.startDigitalHumanSequence()
  },

  onHide() {
    this.clearDigitalHumanTimers()
    this.stopLive2DRenderLoop()
    this.setData({
      welcomeBubbleClass: ''
    })
  },

  onUnload() {
    this.clearDigitalHumanTimers()
    this.stopLive2DRenderLoop()
    if (this.live2DStateTimer) {
      clearInterval(this.live2DStateTimer)
      this.live2DStateTimer = null
    }
  }
})
