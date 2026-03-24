import { ScrollView } from 'react-native'
import React from 'react'
import { styles } from '@/styles/feed.styles'
import { STORIES } from '@/constants/mock-data'
import Story from './Story'

export default function Stories() {
  return (
      <ScrollView
        horizontal
        showsVerticalScrollIndicator={false}
        style={styles.storiesContainer}
      >
        {STORIES.map((story) => (
          <Story key={story.id} story={story} />
        ))}
      </ScrollView>
  )
}