import {Component} from 'react'
import {Chrono} from 'react-chrono'

import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'

import './index.css'

class TimelineView extends Component {
  render() {
    const {timelineItemsList} = this.props

    return (
      <div className="bg-container">
        <h1 className="main-heading">
          MY JOURNEY OF <br /> <span className="sub-heading">CCBP 4.0</span>{' '}
        </h1>

        <div className="chrono-container">
          <Chrono
            items={timelineItemsList}
            theme={{
              primary: '#0967d2',
              secondary: '#ffffff',
              cardBgColor: '#ffffff',
            }}
            mode="VERTICAL_ALTERNATING"
            timelineContent={item => {
              if (item.categoryId === 'COURSE') {
                return <p className="course-date">{item.title}</p>
              }
              return null
            }}
          >
            {timelineItemsList.map(eachItem => {
              if (eachItem.categoryId === 'COURSE') {
                return (
                  <CourseTimelineCard key={eachItem.id} details={eachItem} />
                )
              }

              if (eachItem.categoryId === 'PROJECT') {
                return (
                  <ProjectTimelineCard key={eachItem.id} details={eachItem} />
                )
              }

              return null
            })}
          </Chrono>
        </div>
      </div>
    )
  }
}

export default TimelineView
