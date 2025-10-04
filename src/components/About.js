export default function About() {
  return (
    <div className="container my-5 a">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">About My Blog App</h2>
        <p>
          My Blog App is a user-friendly platform that allows users to create, edit,
          and share blogs with ease. Designed with simplicity and efficiency in mind,
          it provides a smooth reading and writing experience for both writers and readers.
          Users can manage their profiles, create posts, and explore content from other authors.
        </p>
        <h5 className="mt-4">Key Features:</h5>
        <ul>
          <li>Easy user registration and authentication with secure login.</li>
          <li>Profile management: update username and password.</li>
          <li>Create, edit, and delete posts with rich content display.</li>
          <li>Browse all blogs in a responsive dashboard.</li>
          <li>Search and filter blogs based on title, author, or word count.</li>
          <li>Fully responsive design for desktop and mobile.</li>
        </ul>
      </div>
    </div>
  );
}
