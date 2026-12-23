
import { useState, useEffect } from 'react';

export function ProductList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          'http://localhost:2000/api/courses',
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('Invalid API response');
        }

        setCourses(data);

      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load courses');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchCourses();

    return () => {
      controller.abort();
    };
  }, []);

  if (loading) {
    return <p>Loading courses...</p>;
  }

  if (error) {
    return (
      <div className="text-red-600 p-4">
        <h2 className="font-bold">Error Loading Courses</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (courses.length === 0) {
    return <p>No courses found.</p>;
  }

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6 text-blue-950">
        Course List
      </h2>

      {courses.map((course) => (
        <div
          key={course.id}
          className="bg-white p-5 mb-4 rounded-lg shadow"
        >
          <h3 className="text-xl font-bold">
            {course.title}
          </h3>

          <p>Course ID: {course.id}</p>
          <p>Code: {course.code}</p>
          <p>Credit Hours: {course.creditHours}</p>
          <p>Instructor: {course.instructor}</p>
          <p>Available Seats: {course.seats}</p>
        </div>
      ))}
    </div>
  );
}
