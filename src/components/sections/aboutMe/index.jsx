import React from 'react';
import { useInView } from 'react-intersection-observer';

import { countHours } from '../../../utils/countHours';
import { calculateYears } from '../../../utils/calculateYears';
import { BIRTHDAY_DATE, EXPERIENCE_DATE } from '../../../utils/constants';
import CountBox from '../../countBox';
import Layout from '../../layout';
import Squares from '../../Squares';

const AboutMe = () => {
  const [wrapperRef] = useInView({
    threshold: 0.1
  });

  return (
    <Layout title="About" id="About" gridColumn="1/13" bottomLine={false}>
      <Squares />
      <div ref={wrapperRef} className="about-wrapper">
        <p>
          Hello, my name is Adam. I am {calculateYears(new Date(BIRTHDAY_DATE))} years old and I am
          from Poland. I am a Software Engineer with {calculateYears(new Date(EXPERIENCE_DATE))}+
          years of commercial experience designing, developing and maintaining complex software
          across the entire application stack.
          <br />
          <br />
          I build scalable web and mobile applications, distributed systems and AI-powered
          solutions, including LLM integrations. I combine hands-on engineering with system design,
          technical leadership and end-to-end ownership of business-critical features — from
          planning and implementation to production deployment and maintenance.
          <br />
          <strong>Engineering is my craft, and I take full ownership of what I ship.</strong>
        </p>

        <div className="about-amounts-container">
          <CountBox
            text="Years of experience"
            countNumber={calculateYears(new Date(EXPERIENCE_DATE))}
          />
          <CountBox text="Number of written lines of code" countNumber={10000} />
          <CountBox text="Hours spent on coding" countNumber={countHours()} />
        </div>
      </div>
    </Layout>
  );
};

export default AboutMe;
