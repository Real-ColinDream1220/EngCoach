import { Component } from 'react'
import { View, Text, ScrollView, Image } from '@tarojs/components'
import { AtButton, AtCard, AtTag, AtDivider, AtToast, AtIcon } from 'taro-ui'

// Safety check for taro-ui components
const SafeAtButton = AtButton || (() => <View>Button not available</View>)
const SafeAtCard = AtCard || (() => <View>Card not available</View>)
const SafeAtTag = AtTag || (() => <View>Tag not available</View>)
const SafeAtDivider = AtDivider || (() => <View>Divider not available</View>)
const SafeAtToast = AtToast || (() => <View>Toast not available</View>)

// 导入自定义图标组件
import Icon from '../../components/Icon'
import Taro from '@tarojs/taro'
import './index.scss'

// 模拟练习数据
const mockExercises = {
  chapter1: [
    { id: 'ex1-1', title: '基础问候', scenario: '你在学校遇到了新同学，需要用英语打招呼并进行简单交流。' },
    { id: 'ex1-2', title: '自我介绍', scenario: '在英语角活动中，你需要向大家介绍自己的基本情况和兴趣爱好。' },
    { id: 'ex1-3', title: '介绍他人', scenario: '你要把你的朋友介绍给新来的外教老师认识。' },
    { id: 'ex1-4', title: '道别用语', scenario: '放学时，你需要和同学、老师道别。' },
    { id: 'ex1-5', title: '情景对话练习', scenario: '在公园遇到了很久没见的朋友，进行一次完整的对话。' }
  ],
  chapter2: [
    { id: 'ex2-1', title: '介绍家庭', scenario: '在英语课上，老师让你介绍一下你的家庭成员。' },
    { id: 'ex2-2', title: '描述家人', scenario: '向你的笔友描述你的家人的外貌特征和性格。' },
    { id: 'ex2-3', title: '谈论朋友', scenario: '和同学谈论你最好的朋友以及你们常一起做的事情。' },
    { id: 'ex2-4', title: '家庭活动', scenario: '周末你的家庭计划一起出去活动，讨论具体安排。' }
  ],
  chapter3: [
    { id: 'ex3-1', title: '学校设施', scenario: '新同学向你询问学校各设施的位置，你为他介绍。' },
    { id: 'ex3-2', title: '课程描述', scenario: '和你的同桌交流你们最喜欢的课程以及原因。' },
    { id: 'ex3-3', title: '学习习惯', scenario: '向同学分享你的学习习惯和提高英语的方法。' },
    { id: 'ex3-4', title: '师生交流', scenario: '你对作业有疑问，向老师请教。' },
    { id: 'ex3-5', title: '校园活动', scenario: '你想邀请同学参加学校的英语俱乐部活动。' },
    { id: 'ex3-6', title: '考试与评价', scenario: '考试后和同学讨论考试情况和学习计划。' }
  ],
  chapter4: [
    { id: 'ex4-1', title: '兴趣爱好表达', scenario: '在英语自我介绍中，详细介绍你的兴趣爱好。' },
    { id: 'ex4-2', title: '体育活动', scenario: '和同学讨论你们喜欢的体育运动和最近的比赛。' },
    { id: 'ex4-3', title: '音乐与艺术', scenario: '向朋友介绍你喜欢的音乐类型和艺术家。' },
    { id: 'ex4-4', title: '阅读与电影', scenario: '推荐一本你最近读过的好书或看过的好电影。' },
    { id: 'ex4-5', title: '业余时间', scenario: '周末你有什么计划？和朋友分享一下。' }
  ],
  chapter5: [
    { id: 'ex5-1', title: '购物需求', scenario: '你去商店买东西，向店员说明你的需求。' },
    { id: 'ex5-2', title: '询问价格', scenario: '在超市购物时，询问不同商品的价格。' },
    { id: 'ex5-3', title: '讨价还价', scenario: '在市场购物时，尝试与摊主讨价还价。' },
    { id: 'ex5-4', title: '退换商品', scenario: '你买的衣服不合适，去商店要求退换。' }
  ]
}

// 模拟对话回复
const mockReplies = {
  chapter1: {
    'ex1-1': [
      "Hello! Nice to meet you. My name is Emma. What's your name?",
      "I'm from London. How about you? Where are you from?",
      "That's interesting! Do you like studying here?",
      "What's your favorite subject?",
      "It was nice talking to you! See you later!"
    ],
    'ex1-2': [
      "Hi everyone! My name is Emma. I'm very happy to be here today.",
      "I'm 28 years old and I come from London, England.",
      "I've been teaching English for 5 years now.",
      "In my free time, I enjoy reading, traveling, and listening to music.",
      "I'm looking forward to getting to know all of you better!"
    ],
    'ex1-3': [
      "Hello! I'm Emma. It's very nice to meet you.",
      "Thank you for the introduction. John sounds like a great student.",
      "I'm excited to be teaching here and getting to know everyone.",
      "Is John interested in any particular subjects or activities?",
      "It was nice meeting you. Let's catch up again soon!"
    ],
    'ex1-4': [
      "Goodbye! Have a nice day!",
      "See you tomorrow! Don't forget your homework.",
      "Take care! It was nice talking to you.",
      "Have a great weekend! See you on Monday.",
      "Bye for now! Stay safe."
    ],
    'ex1-5': [
      "Oh my goodness! Is that really you? It's been so long!",
      "How have you been? You look great!",
      "What have you been up to lately?",
      "We should definitely meet up more often!",
      "It was wonderful catching up with you!"
    ]
  },
  chapter2: {
    'ex2-1': [
      "I'd love to tell you about my family!",
      "I have a wonderful family with my parents and two siblings.",
      "My father is a teacher and my mother is a nurse.",
      "I have an older brother and a younger sister.",
      "We all get along very well and enjoy spending time together."
    ],
    'ex2-2': [
      "Let me describe my family members for you.",
      "My father is tall and has brown hair. He's very kind and patient.",
      "My mother is shorter and has blonde hair. She's very caring and funny.",
      "My brother is athletic and loves playing sports.",
      "My sister is creative and enjoys drawing and painting."
    ],
    'ex2-3': [
      "I have a best friend named Sarah. We've known each other for years.",
      "Sarah is very funny and always makes me laugh.",
      "We often go to the movies together and share our secrets.",
      "She's also very supportive and helps me with my problems.",
      "I'm really lucky to have such a great friend!"
    ],
    'ex2-4': [
      "This weekend, my family is planning a fun day out.",
      "We're thinking about going to the park for a picnic.",
      "My dad wants to play football with us.",
      "My mom is going to prepare some delicious sandwiches.",
      "It should be a wonderful family day!"
    ]
  },
  chapter3: {
    'ex3-1': [
      "I'd be happy to show you around our school!",
      "The library is on the second floor, next to the computer lab.",
      "The cafeteria is on the first floor, near the main entrance.",
      "The gymnasium is behind the main building.",
      "The teachers' office is on the third floor."
    ],
    'ex3-2': [
      "My favorite subject is English because I love reading stories.",
      "I also enjoy science because the experiments are so interesting.",
      "Math can be challenging, but I like solving problems.",
      "History is fascinating because I learn about the past.",
      "What about you? What's your favorite subject?"
    ],
    'ex3-3': [
      "I have some good study habits that help me learn better.",
      "I always review my notes after each class.",
      "I try to do my homework in a quiet place.",
      "I ask questions when I don't understand something.",
      "I also practice speaking English with my friends."
    ],
    'ex3-4': [
      "Excuse me, teacher. I have a question about the homework.",
      "Could you please explain this problem again?",
      "I'm not sure I understand the instructions.",
      "Thank you for your help. That makes much more sense now.",
      "I'll make sure to follow your advice."
    ],
    'ex3-5': [
      "Hey! I wanted to invite you to join our English club.",
      "We meet every Tuesday after school.",
      "We practice speaking English and have fun activities.",
      "It's a great way to improve your English skills.",
      "Would you like to come and check it out?"
    ],
    'ex3-6': [
      "How did you do on the test? I think I did okay.",
      "The questions were quite challenging this time.",
      "I need to study more for the next exam.",
      "Maybe we can study together next time.",
      "Good luck with your studies!"
    ]
  },
  chapter4: {
    'ex4-1': [
      "I have many hobbies that I enjoy in my free time.",
      "I love reading books, especially mystery novels.",
      "I also enjoy playing the piano and singing.",
      "Sports are important to me too - I play basketball.",
      "I'm always looking for new hobbies to try!"
    ],
    'ex4-2': [
      "I really enjoy playing basketball with my friends.",
      "We have a game every Saturday at the school gym.",
      "Last week's match was really exciting!",
      "I also like watching professional basketball games.",
      "What sports do you like to play?"
    ],
    'ex4-3': [
      "I love listening to different types of music.",
      "My favorite genre is pop music, but I also like jazz.",
      "I play the guitar and sometimes write my own songs.",
      "I also enjoy going to concerts when I can.",
      "Music really helps me relax and feel happy."
    ],
    'ex4-4': [
      "I just finished reading a great book called 'The Great Gatsby'.",
      "It's a classic American novel with an interesting story.",
      "I also watched a wonderful movie called 'Inception'.",
      "The plot was very complex but really engaging.",
      "Do you have any book or movie recommendations?"
    ],
    'ex4-5': [
      "This weekend, I'm planning to relax and have fun.",
      "On Saturday, I'll probably go shopping with my friends.",
      "On Sunday, I might visit my grandparents.",
      "I also want to finish reading my current book.",
      "What are your plans for the weekend?"
    ]
  },
  chapter5: {
    'ex5-1': [
      "Hello! I'm looking for a new pair of shoes.",
      "I need something comfortable for walking.",
      "Do you have any recommendations?",
      "Could you show me what you have in size 8?",
      "Thank you for your help!"
    ],
    'ex5-2': [
      "Excuse me, how much does this shirt cost?",
      "Is there a discount if I buy two?",
      "What about this one? How much is it?",
      "Are there any sales going on today?",
      "Thank you for the information!"
    ],
    'ex5-3': [
      "This is a bit expensive for me.",
      "Could you give me a better price?",
      "What's your best offer?",
      "I can pay cash if that helps.",
      "Thank you for the discount!"
    ],
    'ex5-4': [
      "I'd like to return this item, please.",
      "It doesn't fit me properly.",
      "Do you have a return policy?",
      "Could I exchange it for a different size?",
      "Thank you for your help!"
    ]
  }
}

// 模拟数字人头像
const avatarImages = [
  "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=English%20teacher%20avatar%20smiling%20friendly%20female&sign=506cb86e60245d5679d599c7e03fa5a2",
  "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=English%20teacher%20avatar%20professional%20male&sign=3cdee6b59cd88cccdf71c10f36a37034"
]

export default class Conversation extends Component {
  state = {
    chapterId: '',
    exerciseId: '',
    currentExercise: null as any,
    messages: [] as any[],
    isRecording: false,
    isPlaying: false,
    currentMessageIndex: 0,
    showToast: false,
    toastText: ''
  }

  componentDidMount() {
    const instance = Taro.getCurrentInstance()
    const { chapterId, exerciseId } = instance?.router?.params || {}
    this.setState({
      chapterId: chapterId || '',
      exerciseId: exerciseId || ''
    })
    
    this.loadExerciseData(chapterId || '', exerciseId || '')
    this.startConversation()
  }

  loadExerciseData = (chapterId: string, exerciseId: string) => {
    if (!chapterId) {
      console.error('chapterId is required')
      return
    }
    
    const exercises = mockExercises[chapterId as keyof typeof mockExercises]
    if (exercises) {
      const currentExercise = exercises.find(ex => ex.id === exerciseId)
      this.setState({ currentExercise })
    } else {
      console.error('No exercises found for chapterId:', chapterId)
    }
  }

  startConversation = () => {
    const { chapterId, exerciseId } = this.state
    const replies = mockReplies[chapterId as keyof typeof mockReplies]
    if (replies && exerciseId && replies[exerciseId as keyof typeof replies]) {
      const replyTexts = replies[exerciseId as keyof typeof replies] as string[]
      const messages = replyTexts.map((text: string, index: number) => ({
        id: index,
        text,
        isUser: false,
        timestamp: new Date().getTime() + index * 1000
      }))
      this.setState({ messages })
    }
  }

  handleRecordStart = () => {
    this.setState({ isRecording: true })
    Taro.showToast({
      title: '开始录音...',
      icon: 'none'
    })
  }

  handleRecordStop = () => {
    this.setState({ isRecording: false })
    Taro.showToast({
      title: '录音完成',
      icon: 'success'
    })
    
    // 模拟AI回复
    setTimeout(() => {
      this.addAIMessage()
    }, 1000)
  }

  addAIMessage = () => {
    const { messages, currentMessageIndex } = this.state
    const { chapterId, exerciseId } = this.state
    const replies = mockReplies[chapterId as keyof typeof mockReplies]
    
    if (replies && exerciseId && replies[exerciseId as keyof typeof replies]) {
      const replyTexts = replies[exerciseId as keyof typeof replies] as string[]
      if (currentMessageIndex < replyTexts.length) {
        const newMessage = {
          id: messages.length,
          text: replyTexts[currentMessageIndex],
          isUser: false,
          timestamp: new Date().getTime()
        }
        
        this.setState({
          messages: [...messages, newMessage],
          currentMessageIndex: currentMessageIndex + 1
        })
      }
    }
  }

  handlePlayMessage = (message: any) => {
    this.setState({ isPlaying: true })
    Taro.showToast({
      title: '播放中...',
      icon: 'none'
    })
    
    // 模拟播放完成
    setTimeout(() => {
      this.setState({ isPlaying: false })
    }, 2000)
  }

  handleBack = () => {
    Taro.navigateBack()
  }

  handleComplete = () => {
    Taro.showModal({
      title: '练习完成',
      content: '恭喜你完成了这个练习！要继续下一个练习吗？',
      confirmText: '继续',
      cancelText: '返回',
      success: (res) => {
        if (res.confirm) {
          // 继续下一个练习的逻辑
          Taro.navigateBack()
        } else {
          Taro.navigateBack()
        }
      }
    })
  }

  render() {
    const { 
      currentExercise, 
      messages, 
      isRecording, 
      isPlaying 
    } = this.state

    if (!currentExercise) {
      return (
        <View className='loading-page'>
          <Text className='loading-text'>加载中...</Text>
        </View>
      )
    }

    return (
      <View className='conversation-page'>
        <View className='header'>
          <View className='header-content'>
            <Text className='header-title'>练习详情</Text>
          </View>
        </View>

        {/* 练习信息 */}
        <View className='exercise-info-section'>
          <SafeAtCard className='exercise-info-card'>
            <View className='exercise-info-content'>
              <Text className='exercise-title'>{currentExercise.title}</Text>
              <Text className='exercise-scenario'>{currentExercise.scenario}</Text>
            </View>
          </SafeAtCard>
        </View>

        {/* 对话区域 */}
        <ScrollView className='conversation-area' scrollY scrollIntoView={`message-${messages.length - 1}`}>
          <View className='messages-container'>
            {messages.map((message) => (
              <View 
                key={message.id}
                id={`message-${message.id}`}
                className={`message ${message.isUser ? 'user-message' : 'ai-message'}`}
              >
                {!message.isUser && (
                  <Image 
                    className='avatar' 
                    src={avatarImages[0]} 
                    mode='aspectFill'
                  />
                )}
                
                <View className='message-content'>
                  <View className='message-bubble'>
                    <Text className='message-text'>{message.text}</Text>
                  </View>
                  
                  {!message.isUser && (
                    <SafeAtButton 
                      type='secondary' 
                      size='small'
                      onClick={() => this.handlePlayMessage(message)}
                      className='play-btn'
                      disabled={isPlaying}
                    >
                      🔊 播放
                    </SafeAtButton>
                  )}
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* 录音控制区域 */}
        <View className='recording-section'>
          <SafeAtCard className='recording-card'>
            <View className='recording-content'>
              <Text className='recording-title'>开始你的对话</Text>
              <Text className='recording-tip'>点击下方按钮开始录音，AI会与你进行对话练习</Text>
              
              <View className='recording-controls'>
                <SafeAtButton 
                  type={isRecording ? 'secondary' : 'primary'}
                  size='normal'
                  onClick={isRecording ? this.handleRecordStop : this.handleRecordStart}
                  className={`record-btn ${isRecording ? 'recording' : ''}`}
                >
                  <View className='record-btn-content'>
                    {/* <Icon name={isRecording ? "Stop" : "Mic"} size={20} className='record-icon' /> */}
                    <AtIcon value={isRecording ? "play" : "pause"} size='20' color='white' />
                    <Text className='continue-text'>{isRecording ? '停止录音' : '开始录音'}</Text>
                  </View>
                </SafeAtButton>
              </View>
            </View>
          </SafeAtCard>
        </View>

        {/* 完成按钮 */}
        <View className='complete-section'>
          <SafeAtButton 
            type='primary'
            onClick={this.handleComplete}
            className='continue-text'
          >
            完成练习
          </SafeAtButton>
        </View>
      </View>
    )
  }
}
