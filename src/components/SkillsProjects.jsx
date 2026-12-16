
import { useState, useEffect } from 'react';

export function SkillsProjects() {
  const [items, setItems] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetch('/data_json/skills-projects.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load data');
        }
        return response.json();
      })
      .then((data) => setItems(data.items || []))
      .catch((error) => console.error(error));
  }, []);

  const visibleItems = items.slice(0, showAll ? items.length : 4);

  return (
    <section className="py-12 px-8 bg-gray-100">

      <h2 className="text-3xl font-bold text-blue-950 text-center mb-8">
        My Skills & Projects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
          >
            <span className="text-sm font-semibold text-blue-600">
              {item.type}
            </span>

            <h3 className="text-xl font-bold text-blue-950 mt-3 mb-3">
              {item.title}
            </h3>

            <p className="text-gray-600 text-sm mb-4">
              {item.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}

      </div>

      <div className="text-center mt-8">

        {!showAll && items.length > 4 && (
          <button
            onClick={() => setShowAll(true)}
            className="bg-blue-950 text-white px-6 py-2 rounded-lg hover:bg-blue-800"
          >
            Show More
          </button>
        )}

        {showAll && (
          <button
            onClick={() => setShowAll(false)}
            className="bg-blue-950 text-white px-6 py-2 rounded-lg hover:bg-blue-800"
          >
            Show Less
          </button>
        )}

      </div>

    </section>
  );
}
