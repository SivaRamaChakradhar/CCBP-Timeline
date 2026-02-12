import './index.css'

import {AiFillClockCircle} from 'react-icons/ai'

const CourseTimelineCard = props => {
  const {details} = props
  const {courseTitle, duration, description, tagsList} = details
  return (
    <div className="course-card">
      <div className="course-name">
        <h1 className="course-title">{courseTitle}</h1>
        <span className="duration-container">
          <AiFillClockCircle size={30} />
          <p>{duration}</p>
        </span>
      </div>
      <p className="description">{description}</p>
      <div className="skills-container">
        {tagsList.map(eachSkill => (
          <div className="skill">
            <p>{eachSkill.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CourseTimelineCard
