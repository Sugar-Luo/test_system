// index.js
const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
  data: {
    motto: 'AI实用工具',
    userInfo: {
      avatarUrl: defaultAvatarUrl,
      nickName: '',
    },
    hasUserInfo: false,
    canIUseGetUserProfile: wx.canIUse('getUserProfile'),
    canIUseNicknameComp: wx.canIUse('input.type.nickname'),
    tools: [
      {
        id: 'calculator',
        name: 'AI模型部署资源计算器',
        icon: '⚙️',
        description: '精确计算大语言模型部署所需的GPU资源与带宽'
      },
      {
        id: 'english-game',
        name: '英语学习小游戏',
        icon: '🎮',
        description: '趣味英语单词学习游戏，看表情选单词'
      }
      // 后续可在此处添加更多工具
    ]
  },
  bindViewTap() {
    wx.navigateTo({
      url: '../logs/logs'
    })
  },
  onChooseAvatar(e) {
    const { avatarUrl } = e.detail
    const { nickName } = this.data.userInfo
    this.setData({
      "userInfo.avatarUrl": avatarUrl,
      hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
    })
  },
  onInputChange(e) {
    const nickName = e.detail.value
    const { avatarUrl } = this.data.userInfo
    this.setData({
      "userInfo.nickName": nickName,
      hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
    })
  },
  getUserProfile(e) {
    // 推荐使用wx.getUserProfile获取用户信息，开发者每次通过该接口获取用户个人信息均需用户确认，开发者妥善保管用户快速填写的头像昵称，避免重复弹窗
    wx.getUserProfile({
      desc: '展示用户信息', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
      success: (res) => {
        console.log(res)
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        })
      }
    })
  },

  navigateToTool(e) {
    const toolId = e.currentTarget.dataset.id;
    switch(toolId) {
      case 'calculator':
        wx.navigateTo({
          url: '../calculator/calculator'
        });
        break;
      case 'english-game':
        wx.navigateTo({
          url: '../english-game/english-game'
        });
        break;
      // 后续可在此处添加更多工具的导航
      default:
        wx.showToast({
          title: '功能暂未开放',
          icon: 'none'
        });
    }
  }
})