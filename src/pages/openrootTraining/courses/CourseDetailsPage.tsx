// ============================================================
// COURSE DETAILS ROUTE
// ============================================================

import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import OpenrootIcon from "../../../components/icons/OpenrootIcon";
import CourseFlowShell from "./components/CourseFlowShell";
import EnrollmentNotice from "./components/EnrollmentNotice";
import { buildCoursePath, getCourseByRouteParam } from "./data/courseData";
import "../OCStyle/OCCourseFlow.css";

export default function CourseDetailsPage() {
  const { courseSlug } = useParams();
  const course = getCourseByRouteParam(courseSlug);
  if (!course) return <main className="oc-course-flow"><div className="oc-course-flow__inner"><h1>Course not found</h1><Link to="/openroot-training">Back to Openroot Training</Link></div></main>;
  return (
    <>
      <Helmet><title>{`${course.name} – Details | Openroot Training`}</title><meta name="description" content={`Explore the ${course.name} course at Openroot Training.`} /></Helmet>
      <CourseFlowShell step="overview" backTo="/openroot-training">
        <section className="course-details">
          <h1>{course.name}</h1>
          <p className="duration">{course.duration}</p>
          <div className="highlights-grid">
            {course.description.map((line, index) => (
              <div key={index} className="highlight-card">
                <OpenrootIcon name="check" size={16} accent className="highlight-icon" />
                <span>{line}</span>
              </div>
            ))}
          </div>
          <div className="price-and-pay">
            <span className="price">{course.priceLabel}</span>
            <Link className="pay-button" to={buildCoursePath(course, "enroll")}>Enroll</Link>
            <div className="trust-badges">
              <span className="trust-badge-item">
                <OpenrootIcon name="lock" size={14} />
                Secure Payments
              </span>
              <span aria-hidden="true">•</span>
              <span className="trust-badge-item">
                <OpenrootIcon name="card" size={14} />
                UPI / Cards
              </span>
              <span aria-hidden="true">•</span>
              <span className="trust-badge-item">
                <OpenrootIcon name="check" size={14} accent />
                Refund Policy
              </span>
            </div>
          </div>
        </section>
        <EnrollmentNotice />
      </CourseFlowShell>
    </>
  );
}
