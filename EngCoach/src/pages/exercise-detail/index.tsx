import { Component } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { AtButton, AtCard, AtProgress, AtTag, AtDivider } from 'taro-ui'

// Safety check for taro-ui components
const SafeAtButton = AtButton || (() => <View>Button not available</View>)
const SafeAtCard = AtCard || (() => <View>Card not available</View>)
const SafeAtProgress = AtProgress || (() => <View>Progress not available</View>)
const SafeAtTag = AtTag || (() => <View>Tag not available</View>)
const SafeAtDivider = AtDivider || (() => <View>Divider not available</View>)
import Taro from '@tarojs/taro'
import './index.scss'

// 模拟练习数据
const mockExercises = {
  chapter1: [
    { id: 'ex1-1', title: '基础问候', scenario: '你在学校遇到了新同学，需要用英语打招呼并进行简单交流。', isCompleted: true },
    { id: 'ex1-2', title: '自我介绍', scenario: '在英语角活动中，你需要向大家介绍自己的基本情况和兴趣爱好。', isCompleted: true },
    { id: 'ex1-3', title: '介绍他人', scenario: '你要把你的朋友介绍给新来的外教老师认识。', isCompleted: true },
    { id: 'ex1-4', title: '道别用语', scenario: '放学时，你需要和同学、老师道别。', isCompleted: false },
    { id: 'ex1-5', title: '情景对话练习', scenario: '在公园遇到了很久没见的朋友，进行一次完整的对话。', isCompleted: false }
  ],
  chapter2: [
    { id: 'ex2-1', title: '介绍家庭', scenario: '在英语课上，老师让你介绍一下你的家庭成员。', isCompleted: true },
    { id: 'ex2-2', title: '描述家人', scenario: '向你的笔友描述你的家人的外貌特征和性格。', isCompleted: false },
    { id: 'ex2-3', title: '谈论朋友', scenario: '和同学谈论你最好的朋友以及你们常一起做的事情。', isCompleted: false },
    { id: 'ex2-4', title: '家庭活动', scenario: '周末你的家庭计划一起出去活动，讨论具体安排。', isCompleted: false }
  ],
  chapter3: [
    { id: 'ex3-1', title: '学校设施', scenario: '新同学向你询问学校各设施的位置，你为他介绍。', isCompleted: true },
    { id: 'ex3-2', title: '课程描述', scenario: '和你的同桌交流你们最喜欢的课程以及原因。', isCompleted: false },
    { id: 'ex3-3', title: '学习习惯', scenario: '向同学分享你的学习习惯和提高英语的方法。', isCompleted: false },
    { id: 'ex3-4', title: '师生交流', scenario: '你对作业有疑问，向老师请教。', isCompleted: false },
    { id: 'ex3-5', title: '校园活动', scenario: '你想邀请同学参加学校的英语俱乐部活动。', isCompleted: false },
    { id: 'ex3-6', title: '考试与评价', scenario: '考试后和同学讨论考试情况和学习计划。', isCompleted: false }
  ],
  chapter4: [
    { id: 'ex4-1', title: '兴趣爱好表达', scenario: '在英语自我介绍中，详细介绍你的兴趣爱好。', isCompleted: false },
    { id: 'ex4-2', title: '体育活动', scenario: '和同学讨论你们喜欢的体育运动和最近的比赛。', isCompleted: false },
    { id: 'ex4-3', title: '音乐与艺术', scenario: '向朋友介绍你喜欢的音乐类型和艺术家。', isCompleted: false },
    { id: 'ex4-4', title: '阅读与电影', scenario: '推荐一本你最近读过的好书或看过的好电影。', isCompleted: false },
    { id: 'ex4-5', title: '业余时间', scenario: '周末你有什么计划？和朋友分享一下。', isCompleted: false }
  ],
  chapter5: [
    { id: 'ex5-1', title: '购物需求', scenario: '你去商店买东西，向店员说明你的需求。', isCompleted: false },
    { id: 'ex5-2', title: '询问价格', scenario: '在超市购物时，询问不同商品的价格。', isCompleted: false },
    { id: 'ex5-3', title: '讨价还价', scenario: '在市场购物时，尝试与摊主讨价还价。', isCompleted: false },
    { id: 'ex5-4', title: '退换商品', scenario: '你买的衣服不合适，去商店要求退换。', isCompleted: false }
  ]
}

// 章节信息
const chapterInfo = {
  chapter1: { title: '第一章：日常问候与介绍', description: '学习如何用英语进行日常问候和自我介绍' },
  chapter2: { title: '第二章：谈论家庭与朋友', description: '练习描述家庭成员和朋友的情况' },
  chapter3: { title: '第三章：学校生活', description: '学习关于学校生活和学习的英语表达' },
  chapter4: { title: '第四章：兴趣与爱好', description: '练习谈论个人兴趣爱好的英语表达' },
  chapter5: { title: '第五章：购物与消费', description: '学习购物场景中的英语对话' }
}

export default class ExerciseDetail extends Component {
  state = {
    chapterId: '',
    exerciseId: '',
    currentExercise: null as any,
    chapterData: null as any
  }

  componentDidMount() {
    const instance = Taro.getCurrentInstance()
    const { chapterId, exerciseId } = instance?.router?.params || {}
    
    console.log('ExerciseDetail componentDidMount:', { chapterId, exerciseId })
    
    this.setState({
      chapterId: chapterId || '',
      exerciseId: exerciseId || ''
    })
    
    // 延迟加载数据，避免阻塞页面渲染
    setTimeout(() => {
      this.loadExerciseData(chapterId || '', exerciseId || '')
    }, 100)
  }

  loadExerciseData = (chapterId: string, exerciseId: string) => {
    if (!chapterId) {
      console.error('chapterId is required')
      return
    }
    
    const exercises = mockExercises[chapterId as keyof typeof mockExercises]
    const chapter = chapterInfo[chapterId as keyof typeof chapterInfo]
    
    if (exercises && chapter) {
      const currentExercise = exercises.find(ex => ex.id === exerciseId) || exercises[0]
      this.setState({
        currentExercise,
        chapterData: chapter
      })
    } else {
      console.error('No exercises or chapter found for chapterId:', chapterId)
    }
  }

  handleExerciseClick = (exercise: any) => {
    this.setState({ currentExercise: exercise })
  }

  handleStartExercise = () => {
    const { chapterId, currentExercise } = this.state
    if (currentExercise) {
      Taro.navigateTo({
        url: `/pages/conversation/index?chapterId=${chapterId}&exerciseId=${currentExercise.id}`
      })
    }
  }

  handleBack = () => {
    Taro.navigateBack()
  }

  render() {
    const { chapterId, exerciseId, currentExercise, chapterData } = this.state
    
    if (!chapterData || !currentExercise) {
      return (
        <View className='loading-page'>
          <Text className='loading-text'>加载中...</Text>
        </View>
      )
    }

    const exercises = mockExercises[chapterId as keyof typeof mockExercises] || []
    const completedCount = exercises.filter(ex => ex.isCompleted).length
    const totalCount = exercises.length
    const progress = Math.round((completedCount / totalCount) * 100)

    return (
      <ScrollView className='exercise-detail-page' scrollY>
        <View className='page-content'>
          {/* 顶部导航栏 */}
          <View className='header'>
          <View className='header-content'>
            <Text className='header-title'>练习详情</Text>
          </View>
        </View>

        {/* 章节信息 */}
        <View className='chapter-info-section'>
          <SafeAtCard className='chapter-info-card'>
            <View className='chapter-info-content'>
              <Text className='chapter-title'>{chapterData.title}</Text>
              <Text className='chapter-description'>{chapterData.description}</Text>
              
              <View className='chapter-progress'>
                <View className='progress-header'>
                  <Text className='progress-label'>章节进度</Text>
                  {/* <Text className='progress-percentage'>{progress}%</Text> */}
                </View>
                <SafeAtProgress 
                  percent={progress} 
                  strokeWidth={8}
                  color='#52c41a'
                  className='progress-bar'
                />
                <Text className='progress-text'>
                  已完成 {completedCount} / {totalCount} 个练习
                </Text>
              </View>
            </View>
          </SafeAtCard>
        </View>

        {/* 当前练习详情 */}
        <View className='current-exercise-section'>
          <SafeAtCard title='当前练习' className='current-exercise-card'>
            <View className='exercise-content'>
              <View className='exercise-header'>
                <Text className='exercise-title'>{currentExercise.title}</Text>
                <SafeAtTag 
                  type={currentExercise.isCompleted ? 'success' : 'default'}
                  size='small'
                >
                  {currentExercise.isCompleted ? '已完成' : '未完成'}
                </SafeAtTag>
              </View>
              
              <Text className='exercise-scenario'>{currentExercise.scenario}</Text>
              
              <SafeAtButton 
                type='primary' 
                onClick={this.handleStartExercise}
                className='continue-text'
              >
                {currentExercise.isCompleted ? '重新练习' : '开始练习'}
              </SafeAtButton>
            </View>
          </SafeAtCard>
        </View>

        {/* 练习列表 */}
        <View className='exercises-section'>
          <SafeAtCard title='所有练习' className='exercises-card'>
            <View className='exercises-list'>
              {exercises.map((exercise, index) => (
                <View 
                  key={exercise.id}
                  className={`exercise-item ${exercise.id === currentExercise.id ? 'active' : ''}`}
                  onClick={() => this.handleExerciseClick(exercise)}
                >
                  <View className='exercise-item-content'>
                    <View className='exercise-item-header'>
                      <Text className='exercise-item-title'>{exercise.title}</Text>
                      <SafeAtTag 
                        type={exercise.isCompleted ? 'success' : 'default'}
                        size='small'
                      >
                        {exercise.isCompleted ? '✓' : '○'}
                      </SafeAtTag>
                    </View>
                    <Text className='exercise-item-scenario'>{exercise.scenario}</Text>
                  </View>
                </View>
              ))}
            </View>
          </SafeAtCard>
        </View>

        {/* 学习建议 */}
        <View className='tips-section'>
          <SafeAtCard title='学习建议' className='tips-card'>
            <View className='tips-content'>
              <View className='tip-item'>
                <Text className='tip-icon'>💡</Text>
                <Text className='tip-text'>建议先完成基础练习，再进行情景对话</Text>
              </View>
              <View className='tip-item'>
                <Text className='tip-icon'>🎯</Text>
                <Text className='tip-text'>每个练习都有不同的难度，循序渐进</Text>
              </View>
              <View className='tip-item'>
                <Text className='tip-icon'>📚</Text>
                <Text className='tip-text'>可以重复练习，提高口语流利度</Text>
              </View>
            </View>
          </SafeAtCard>
        </View>
        </View>
      </ScrollView>
    )
  }
}
