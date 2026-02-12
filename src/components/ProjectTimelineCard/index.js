import './index.css'

import {AiFillCalendar} from 'react-icons/ai'

const ProjectTimelineCard = props => {
  const {details} = props
  const {imageUrl, description, duration, projectTitle, projectUrl} = details
  return (
    <div className="project-card">
      <img className="image" alt="project" src={imageUrl} />
      <div className="project-container">
        <h1 className="project-name">{projectTitle}</h1>
        <span className="duration">
          <AiFillCalendar />
          <p>{duration}</p>
        </span>
      </div>
      <p className="description">{description}</p>
      <a className="url" href={projectUrl} target="blank">
        Visit
      </a>
    </div>
  )
}

export default ProjectTimelineCard
