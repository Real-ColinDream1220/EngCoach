import { Component } from 'react'
import { View, Text, Image, ScrollView, Picker } from '@tarojs/components'
import { AtButton, AtCard, AtProgress,  AtForm, AtInput, AtDivider, AtList, AtListItem } from 'taro-ui'
import { AtIcon } from 'taro-ui'

// Safety check for taro-ui components
const SafeAtButton = AtButton || (() => <View>Button not available</View>)
const SafeAtCard = AtCard || (() => <View>Card not available</View>)
const SafeAtProgress = AtProgress || (() => <View>Progress not available</View>)
const SafeAtList = AtList || (() => <View>List not available</View>)
const SafeAtListItem = AtListItem || (() => <View>ListItem not available</View>)

// 导入自定义图标组件
import Icon from '../../components/Icon'
import Taro from '@tarojs/taro'
import './index.scss'

// 表单选项数据
const formOptions = {
  grades: [
    { value: 'grade1', label: '一年级' },
    { value: 'grade2', label: '二年级' },
    { value: 'grade3', label: '三年级' },
    { value: 'grade4', label: '四年级' },
    { value: 'grade5', label: '五年级' },
    { value: 'grade6', label: '六年级' },
    { value: 'grade7', label: '七年级' },
    { value: 'grade8', label: '八年级' },
    { value: 'grade9', label: '九年级' },
    { value: 'grade10', label: '高一' },
    { value: 'grade11', label: '高二' },
    { value: 'grade12', label: '高三' }
  ],
  textbookVersions: [
    { value: 'pep', label: '人教版' },
    { value: 'foreign', label: '外研版' },
    { value: 'oxford', label: '牛津版' },
    { value: 'shanghai', label: '沪教版' },
    { value: 'jiangsu', label: '苏教版' },
    { value: 'beijing', label: '北京版' },
    { value: 'guangdong', label: '粤教版' },
    { value: 'hunan', label: '湘教版' }
  ],
  chapters: [
    { value: 'chapter1', label: '第一章' },
    { value: 'chapter2', label: '第二章' },
    { value: 'chapter3', label: '第三章' },
    { value: 'chapter4', label: '第四章' },
    { value: 'chapter5', label: '第五章' },
    { value: 'chapter6', label: '第六章' },
    { value: 'chapter7', label: '第七章' },
    { value: 'chapter8', label: '第八章' },
    { value: 'chapter9', label: '第九章' },
    { value: 'chapter10', label: '第十章' }
  ],
  sections: [
    { value: 'section1', label: '第一节' },
    { value: 'section2', label: '第二节' },
    { value: 'section3', label: '第三节' },
    { value: 'section4', label: '第四节' },
    { value: 'section5', label: '第五节' },
    { value: 'section6', label: '第六节' }
  ]
}

// 模拟章节数据
const mockChapters = [
  {
    id: 'chapter1',
    title: '第一章：日常问候与介绍',
    description: '学习如何用英语进行日常问候和自我介绍',
    progress: 60,
    exercises: 5,
    completed: 3,
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=English%20conversation%20greeting%20people%20casual%20chat%20illustration&sign=a54f2fc0387f888ae74e04bd4b50d13d'
  },
  {
    id: 'chapter2',
    title: '第二章：谈论家庭与朋友',
    description: '练习描述家庭成员和朋友的情况',
    progress: 40,
    exercises: 4,
    completed: 1,
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Family%20members%20friends%20conversation%20illustration&sign=6cb5fa6025fd393bfd9f3d823c15d8d6'
  },
  {
    id: 'chapter3',
    title: '第三章：学校生活',
    description: '学习关于学校生活和学习的英语表达',
    progress: 20,
    exercises: 6,
    completed: 1,
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=School%20life%20classroom%20study%20conversation%20illustration&sign=2e9fb9ca71f5c16d74a89f8a530be665'
  },
  {
    id: 'chapter4',
    title: '第四章：兴趣与爱好',
    description: '练习谈论个人兴趣爱好的英语表达',
    progress: 0,
    exercises: 5,
    completed: 0,
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Hobbies%20interests%20conversation%20illustration&sign=ccee13e76883cd91b9f8fe209d853ee8'
  },
  {
    id: 'chapter5',
    title: '第五章：购物与消费',
    description: '学习购物场景中的英语对话',
    progress: 0,
    exercises: 4,
    completed: 0,
    image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Shopping%20conversation%20store%20mall%20illustration&sign=f6b86b635ffbc7cdaf8878081db98e50'
  }
]

// 章节练习数据
const mockExercises = {
  chapter1: [
    { id: 'ex1-1', title: '基础问候', isCompleted: true },
    { id: 'ex1-2', title: '自我介绍', isCompleted: true },
    { id: 'ex1-3', title: '介绍他人', isCompleted: true },
    { id: 'ex1-4', title: '道别用语', isCompleted: false },
    { id: 'ex1-5', title: '情景对话练习', isCompleted: false }
  ],
  chapter2: [
    { id: 'ex2-1', title: '介绍家庭', isCompleted: true },
    { id: 'ex2-2', title: '描述家人', isCompleted: false },
    { id: 'ex2-3', title: '谈论朋友', isCompleted: false },
    { id: 'ex2-4', title: '家庭活动', isCompleted: false }
  ],
  chapter3: [
    { id: 'ex3-1', title: '学校设施', isCompleted: true },
    { id: 'ex3-2', title: '课程描述', isCompleted: false },
    { id: 'ex3-3', title: '学习习惯', isCompleted: false },
    { id: 'ex3-4', title: '师生交流', isCompleted: false },
    { id: 'ex3-5', title: '校园活动', isCompleted: false },
    { id: 'ex3-6', title: '考试与评价', isCompleted: false }
  ],
  chapter4: [
    { id: 'ex4-1', title: '兴趣爱好表达', isCompleted: false },
    { id: 'ex4-2', title: '体育活动', isCompleted: false },
    { id: 'ex4-3', title: '音乐与艺术', isCompleted: false },
    { id: 'ex4-4', title: '阅读与电影', isCompleted: false },
    { id: 'ex4-5', title: '业余时间', isCompleted: false }
  ],
  chapter5: [
    { id: 'ex5-1', title: '购物需求', isCompleted: false },
    { id: 'ex5-2', title: '询问价格', isCompleted: false },
    { id: 'ex5-3', title: '讨价还价', isCompleted: false },
    { id: 'ex5-4', title: '退换商品', isCompleted: false }
  ]
}

interface FormState {
  grade: string
  textbookVersion: string
  chapter: string
  section: string
}

export default class ChapterList extends Component {
  state = {
    formData: {
      grade: '',
      textbookVersion: '',
      chapter: '',
      section: ''
    } as FormState,
    showForm: false,
    hasFiltered: false,
    formErrors: {} as {[key: string]: string}
  }

  // 计算总体进度
  getOverallProgress = () => {
    const totalExercises = (Object.values(mockExercises) as any[]).flat().length
    const completedExercises = (Object.values(mockExercises) as any[]).flat().filter((ex: any) => ex.isCompleted).length
    return Math.round((completedExercises / totalExercises) * 100)
  }

  // 表单处理函数
  handleFormChange = (field: keyof FormState, value: string) => {
    this.setState({
      formData: {
        ...this.state.formData,
        [field]: value
      }
    })
  }

  validateForm = () => {
    const errors: {[key: string]: string} = {}
    
    if (!this.state.formData.grade) {
      errors.grade = '请选择年级'
    }
    
    if (!this.state.formData.textbookVersion) {
      errors.textbookVersion = '请选择教材版本'
    }
    
    this.setState({ formErrors: errors })
    return Object.keys(errors).length === 0
  }

  handleFormSubmit = () => {
    if (!this.validateForm()) {
      return
    }
    
    console.log('表单提交:', this.state.formData)
    // 标记已经筛选过，显示学习进度和章节
    this.setState({
      hasFiltered: true,
      showForm: false
    })
  }

  resetForm = () => {
    this.setState({
      formData: {
        grade: '',
        textbookVersion: '',
        chapter: '',
        section: ''
      },
      formErrors: {}
    })
  }

  handleChapterClick = (chapterId: string) => {
    console.log('handleChapterClick called with chapterId:', chapterId)
    const exercises = mockExercises[chapterId as keyof typeof mockExercises]
    console.log('Found exercises:', exercises)
    
    if (exercises && exercises.length > 0) {
      const url = `/pages/exercise-detail/index?chapterId=${chapterId}&exerciseId=${exercises[0].id}`
      console.log('Navigating to:', url)
      
      Taro.navigateTo({
        url: url
      }).then(() => {
        console.log('Navigation successful')
      }).catch((error) => {
        console.error('Navigation failed:', error)
      })
    } else {
      console.error('No exercises found for chapterId:', chapterId)
    }
  }

  render() {
    const { formData, showForm, hasFiltered, formErrors } = this.state
    const overallProgress = this.getOverallProgress()
    const totalExercises = (Object.values(mockExercises) as any[]).flat().length
    const completedExercises = (Object.values(mockExercises) as any[]).flat().filter((ex: any) => ex.isCompleted).length

    return (
      <ScrollView className='chapter-list-page' scrollY>
        <View className='page-content'>
        {/* 顶部导航栏 */}
        <View className='header'>
          <View className='header-content'>
            <View className='header-left'>
              <AtIcon value='tags' size='32' color='white' />
              <Text className='header-title'>学习章节</Text>
            </View>
            <View className='header-right'>
              {/* <AtIcon value='user' size='32' color='white' /> */}
              <Text className='user-name'>学生</Text>
            </View>
          </View>
        </View>

                {/* 筛选表单 */}
                <View className='filter-section'>
                  <SafeAtCard className='filter-card'>
                    <View className='filter-header'>
                      <View className='filter-title-section'>
                        {/* <View className='filter-icon-wrapper'>
                          <AtIcon value='equalizer' size='32' color='white' />
                        </View> */}
                        <AtIcon value='equalizer' size='32' color='white' />
                        <View className='filter-title-content'>
                          <Text className='filter-title'>课程筛选</Text>
                          <Text className='filter-subtitle'>选择适合的学习内容</Text>
                        </View>
                      </View>
                      <View className='toggle-btn-wrapper'>
                        <SafeAtButton
                          type='primary'
                          size='small'
                          onClick={() => this.setState({ showForm: !showForm })}
                          className={`toggle-btn ${showForm ? 'expanded' : 'collapsed'}`}
                        >
                          {/* <Icon name={showForm ? "ChevronUp" : "ChevronDown"} size={18} className='toggle-icon' /> */}
                          <AtIcon value={showForm ? "chevron-up" : "chevron-down"} size='18' color='white' />
                          <Text className='toggle-text'>{showForm ? '收起' : '展开'}</Text>
                        </SafeAtButton>
                      </View>
                    </View>

            {showForm && (
              <View className='filter-content'>
                {/* 当前教材信息 */}
                <SafeAtCard className='textbook-card'>
                  <View className='textbook-info'>
                    {/* <Icon name="Book" size={40} className='textbook-icon' /> */}
                    <AtIcon value="bookmark" size='40' color='#667eea' />
                    <View className='textbook-details'>
                      <Text className='textbook-label'>当前教材:</Text>
                      <Text className='textbook-name'>牛津上海版1年级第一学期</Text>
                    </View>
                  </View>
                </SafeAtCard>

                {/* 筛选选项列表 */}
                <SafeAtList className='filter-list'>
                  {/* 年级选择 */}
                  <Picker
                    mode='selector'
                    range={formOptions.grades}
                    rangeKey='label'
                    value={formOptions.grades.findIndex(item => item.value === formData.grade)}
                    onChange={(e) => this.handleFormChange('grade', formOptions.grades[(e.detail.value as number)].value)}
                  >
                    <SafeAtListItem
                      title='年级'
                      note={formData.grade ? formOptions.grades.find(item => item.value === formData.grade)?.label : '请选择年级'}
                      arrow='right'
                      extraText={formErrors.grade ? '⚠️' : ''}
                    />
                  </Picker>
                  
                  {/* 教材版本选择 */}
                  <Picker
                    mode='selector'
                    range={formOptions.textbookVersions}
                    rangeKey='label'
                    value={formOptions.textbookVersions.findIndex(item => item.value === formData.textbookVersion)}
                    onChange={(e) => this.handleFormChange('textbookVersion', formOptions.textbookVersions[(e.detail.value as number)].value)}
                  >
                    <SafeAtListItem
                      title='教材版本'
                      note={formData.textbookVersion ? formOptions.textbookVersions.find(item => item.value === formData.textbookVersion)?.label : '请选择教材版本'}
                      arrow='right'
                      extraText={formErrors.textbookVersion ? '⚠️' : ''}
                    />
                  </Picker>
                  
                  {/* 章节选择 */}
                  <Picker
                    mode='selector'
                    range={formOptions.chapters}
                    rangeKey='label'
                    value={formOptions.chapters.findIndex(item => item.value === formData.chapter)}
                    onChange={(e) => this.handleFormChange('chapter', formOptions.chapters[(e.detail.value as number)].value)}
                  >
                    <SafeAtListItem
                      title='章节'
                      note={formData.chapter ? formOptions.chapters.find(item => item.value === formData.chapter)?.label : '请选择章节'}
                      arrow='right'
                    />
                  </Picker>
                  
                  {/* 节选择 */}
                  <Picker
                    mode='selector'
                    range={formOptions.sections}
                    rangeKey='label'
                    value={formOptions.sections.findIndex(item => item.value === formData.section)}
                    onChange={(e) => this.handleFormChange('section', formOptions.sections[(e.detail.value as number)].value)}
                  >
                    <SafeAtListItem
                      title='节'
                      note={formData.section ? formOptions.sections.find(item => item.value === formData.section)?.label : '请选择节'}
                      arrow='right'
                    />
                  </Picker>
                </SafeAtList>

                {/* 操作按钮 */}
                <View className='action-buttons'>
                  <SafeAtButton
                    type='primary'
                    onClick={this.handleFormSubmit}
                    className='submit-button'
                  >
                    {/* <Icon name="Filter" size={24} className='button-icon' /> */}
                    <AtIcon value="search" size='20' color='white' />
                    <Text className='button-text'>查找课程</Text>
                  </SafeAtButton>
                  <SafeAtButton
                    onClick={this.resetForm}
                    className='reset-button'
                  >
                    <AtIcon value="reload" size='20' color='#667eea' />
                    <Text className='button-text'>重置</Text>
                  </SafeAtButton>
                </View>
              </View>
            )}
          </SafeAtCard>
        </View>

        {/* 只有在筛选后才显示学习进度和章节 */}
        {hasFiltered && (
          <>
            {/* 进度卡片 */}
            <View className='progress-section'>
              <SafeAtCard title='学习进度' className='progress-card'>
                <View className='progress-header'>
                  <Text className='progress-title'>总体进度</Text>
                  {/* <Text className='progress-percentage'>{overallProgress}%</Text> */}
                </View>
                
                <SafeAtProgress 
                  percent={overallProgress} 
                  strokeWidth={8}
                  color='#52c41a'
                  className='progress-bar'
                />
                
                <Text className='progress-text'>
                  已完成 {completedExercises} / {totalExercises} 个练习
                </Text>
              </SafeAtCard>
            </View>

            {/* 章节列表 */}
            <View className='chapters-section'>
              <Text className='section-title'>课程章节</Text>
              <View className='chapters-grid'>
                {mockChapters.map((chapter) => (
                  <SafeAtCard 
                    key={chapter.id}
                    className='chapter-card'
                    title={chapter.title}
                    // extra={`${chapter.progress}%`}
                    onClick={() => this.handleChapterClick(chapter.id)}
                  >
                    <View className='chapter-content'>
                      <Image 
                        src={chapter.image} 
                        className='chapter-image' 
                        mode='aspectFill'
                      />
                      <Text className='chapter-description'>{chapter.description}</Text>
                      
                      <SafeAtProgress 
                        percent={chapter.progress} 
                        strokeWidth={6}
                        color='#52c41a'
                        className='chapter-progress-bar'
                      />

                      <View className='chapter-meta'>
                        <Text className='chapter-stats'>
                          {chapter.completed} / {chapter.exercises} 个练习
                        </Text>
                        <Text className='chapter-status'>
                          {chapter.completed > 0 ? '已开始' : '未开始'}
                        </Text>
                      </View>

                      <SafeAtButton 
                        type='primary' 
                        size='small'
                        className='continue-btn'
                        onClick={(e) => {
                          e.stopPropagation()
                          this.handleChapterClick(chapter.id)
                        }}
                      >
                        <Text className='continue-text'>继续学习</Text>
                      </SafeAtButton>
                    </View>
                  </SafeAtCard>
                ))}
              </View>
            </View>
          </>
        )}

        {/* 如果还没有筛选，显示提示信息 */}
        {!hasFiltered && (
          <View className='empty-section'>
            <SafeAtCard className='empty-card'>
              <View className='empty-content'>
                <Icon name="Filter" size={80} className='empty-icon' />
                <Text className='empty-title'>请先筛选课程</Text>
                <Text className='empty-description'>
                  使用上方的筛选表单选择年级、教材版本、章节等信息，然后点击"筛选课程"按钮来查看相应的学习内容。
                </Text>
              </View>
            </SafeAtCard>
          </View>
        )}

        {/* 页脚 */}
        <View className='footer'>
          <Text className='footer-text'>
            © 2025 EngCoach 英语口语训练助手 | 让每一次练习都有价值
          </Text>
        </View>
        </View>
      </ScrollView>
    )
  }
}