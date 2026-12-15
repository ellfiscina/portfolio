'use client';

import './about.css';

import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import ListGroup from 'react-bootstrap/ListGroup';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Row from 'react-bootstrap/Row';
import Tooltip from 'react-bootstrap/Tooltip';

import me3 from '@/assets/me3.jpg';
import { type AboutItem, hobbies, skillIcons } from '@/lib/data';

function ContactIcon({ label }: { label: string }) {
  if (label === 'Phone') {
    return (
      <a href='tel:+4676-011-0358' className='About-icon' aria-label='Call'>
        <FontAwesomeIcon widthAuto icon={faPhone} />
      </a>
    );
  }
  if (label === 'Email') {
    return (
      <a
        href='mailto:ellfiscina@gmail.com'
        className='About-icon'
        aria-label='Send email'
      >
        <FontAwesomeIcon widthAuto icon={faEnvelope} />
      </a>
    );
  }
  return null;
}

export default function About({ about }: { about: AboutItem[] }) {
  return (
    <Container className='About' id='about' fluid='md'>
      <h2 className='Section-title'>
        About <span className='highlight'>me</span>
      </h2>
      <p>
        I&apos;m a full stack developer and a crafter. I like to try new things
        and experiment with different technologies.
      </p>
      <Row>
        <Col xs={12} md={4}>
          <ListGroup variant='flush'>
            {about.map((a) => (
              <ListGroup.Item key={a.label}>
                <p className='About-list'>
                  <b>{a.label}:</b>{' '}
                  <span>
                    {a.value} <ContactIcon label={a.label} />
                  </span>
                </p>
              </ListGroup.Item>
            ))}
          </ListGroup>
          <Button className='About-btn'>Download CV</Button>
        </Col>
        <Col className='About-image' xs={12} md={4}>
          <Image
            src={me3}
            alt='Ellen Fiscina'
            className='img-fluid'
            sizes='(min-width: 768px) 33vw, 100vw'
          />
        </Col>
        <Col className='About-skills' xs={12} md={4}>
          <h5>My Skills</h5>
          <div className='About-skills-icons'>
            {skillIcons.map((icon) => (
              <div key={icon.name}>
                <Image
                  src={icon.image}
                  alt={icon.name}
                  title={icon.name}
                  width={32}
                  height={32}
                />
              </div>
            ))}
          </div>
          <div className='About-hobbies'>
            <h5>My Hobbies</h5>
            <div className='About-icons'>
              {hobbies.map((hobby) => (
                <div key={hobby.name}>
                  <OverlayTrigger
                    placement='top'
                    overlay={<Tooltip>{hobby.name}</Tooltip>}
                  >
                    <Image
                      src={hobby.image}
                      alt={hobby.name}
                      width={32}
                      height={32}
                    />
                  </OverlayTrigger>{' '}
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
