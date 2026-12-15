import './projects.css';

import Image, { type StaticImageData } from 'next/image';
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import CardImgOverlay from 'react-bootstrap/CardImgOverlay';
import CardText from 'react-bootstrap/CardText';
import CardTitle from 'react-bootstrap/CardTitle';
import Container from 'react-bootstrap/Container';

import emotion from '@/assets/emotion.png';
import exlibris2 from '@/assets/exlibris2.png';
import interage from '@/assets/interage.png';

interface Project {
  title: string;
  image: StaticImageData;
  description: string;
  skills: string;
}

const projects: Project[] = [
  {
    title: 'ExLibris',
    image: exlibris2,
    description:
      'A personal library organizer. The books are registered and organized in shelves (read, to read, reading, owned and wish list). It is also possible to view a list of authors and editors with their respective books and graphs concerning the reading habits of the user.',
    skills: 'Ruby on Rails, Javascript, HTML, CSS, Postgresql',
  },
  {
    title: 'Emotion.ly',
    image: emotion,
    description:
      'A tool that perform emotion and sentiment analysis of a book using NLP and displays the results in a variety of graphs',
    skills: 'Python, Django, Javascript (D3.js)',
  },
  {
    title: "Company's website",
    image: interage,
    description: 'Landing page for a company I worked as intern',
    skills: 'HTML, SASS, Javascript, jQuery',
  },
];

export default function Projects() {
  return (
    <Container className='Projects'>
      <h2 className='Section-title'>Some Projects </h2>
      <CardGroup>
        {projects.map((project) => (
          <Card className='Projects-card' key={project.title}>
            <Image
              src={project.image}
              alt={project.title}
              className='card-img-top'
              sizes='(min-width: 576px) 33vw, 100vw'
            />
            <CardImgOverlay>
              <CardTitle>{project.title}</CardTitle>
              <CardText>{project.description}</CardText>
              <CardText>
                <b>Skills:</b> {project.skills}
              </CardText>
            </CardImgOverlay>
          </Card>
        ))}
      </CardGroup>
    </Container>
  );
}
