import React from "react";
import "./HomeScreen.css";
import { Container, Row, Col, Button, Card, Collapse } from "react-bootstrap";
import { experiencias } from "../../data/experiencias";

const HomeScreen: React.FC = () => {
	const [openAboutMe, setOpenAboutMe] = React.useState(false);

	return (
		<div className="landing">
			<div style={{ backgroundColor: "#0f0f0f", color: "#f5f5f5" }}>
				{/* Hero */}
				<section
					className="d-flex flex-column justify-content-center align-items-center text-center"
					style={{
						minHeight: "100vh",
						background: "linear-gradient(135deg, #1f1f1f, #0d0d0d)",
						padding: "2rem",
					}}
				>
					<h1 className="display-4 fw-bold mb-3">
						Hola, soy <span style={{ color: "#00d8ff" }}>SEBASTIAN</span> 👋
					</h1>
					<p className="lead mb-4">
						Desarrollador Full Stack | Apasionado por crear experiencias rápidas y
						modernas
					</p>
					<Button
						href="#projects"
						variant="info"
						className="fw-bold"
						style={{ color: "#0f0f0f" }}
					>
						Ver proyectos
					</Button>
				</section>

				{/* Sobre mí */}
				<section id="about" className="py-5 bg-dark text-light text-center">
					<Container>
						<h2 className="mb-4 text-info">Sobre mí</h2>

						{/* Texto base */}
						<p className="mx-auto" style={{ maxWidth: "700px" }}>
							Soy un desarrollador con experiencia en React, TypeScript, Node.js y
							Spring Boot. Me encanta construir aplicaciones escalables y resolver
							problemas complejos con soluciones elegantes y eficientes.
						</p>

						{/* Botón toggle */}
						<Button
							onClick={() => setOpenAboutMe(!openAboutMe)}
							aria-controls="timeline"
							aria-expanded={openAboutMe}
							variant="info"
							className="fw-bold mt-3"
							style={{ color: "#0f0f0f" }}
						>
							{openAboutMe ? "Mostrar menos" : "Conocer más"}
						</Button>

						{/* Timeline con animación */}
						<Collapse in={openAboutMe}>
							<div
								id="timeline"
								className={`mt-5 text-start timeline-container ${
									openAboutMe ? "is-open" : ""
								}`}
							>
								{experiencias.map((exp, i) => (
									<div
										key={i}
										className="timeline-item"
										// retraso escalonado por item
										style={{ ["--delay" as any]: `${i * 90}ms` }}
									>
										{/* Punto */}
										<span className="timeline-dot" aria-hidden />

										{/* Card */}
										<Card bg="dark" text="light" className="shadow-sm">
											<Card.Body>
												<Card.Title className="fw-bold">{exp.puesto}</Card.Title>
												<Card.Subtitle className="mb-2 text-info">
													{exp.empresa}
												</Card.Subtitle>
												<Card.Text className="mb-1">
													<small>{exp.fecha}</small>
												</Card.Text>
												<Card.Text className="mb-1">
													<small>{exp.lugar}</small>
												</Card.Text>
												<Card.Text>{exp.descripcion}</Card.Text>
												<div>
													{exp.skills.map((s, idx) => (
														<span key={idx} className="badge bg-secondary me-2 mb-2">
															{s}
														</span>
													))}
												</div>
											</Card.Body>
										</Card>
									</div>
								))}
							</div>
						</Collapse>
					</Container>
				</section>

				{/* Proyectos */}
				<section id="projects" className="py-5 bg-black">
					<Container>
						<h2 className="text-center mb-5 text-info">Proyectos</h2>
						<Row xs={1} md={3} className="g-4">
							<Col>
								<Card bg="dark" text="light" className="h-100 shadow-sm">
									<Card.Body>
										<Card.Title>Portfolio Website</Card.Title>
										<Card.Text>Una landing moderna construida con React y CSS.</Card.Text>
										<Card.Link href="#" className="text-info fw-bold">
											Ver más →
										</Card.Link>
									</Card.Body>
								</Card>
							</Col>
							<Col>
								<Card bg="dark" text="light" className="h-100 shadow-sm">
									<Card.Body>
										<Card.Title>App de Notas</Card.Title>
										<Card.Text>
											Aplicación para gestionar notas con autenticación.
										</Card.Text>
										<Card.Link href="#" className="text-info fw-bold">
											Ver más →
										</Card.Link>
									</Card.Body>
								</Card>
							</Col>
							<Col>
								<Card bg="dark" text="light" className="h-100 shadow-sm">
									<Card.Body>
										<Card.Title>E-commerce</Card.Title>
										<Card.Text>Plataforma de compras con carrito y pagos.</Card.Text>
										<Card.Link href="#" className="text-info fw-bold">
											Ver más →
										</Card.Link>
									</Card.Body>
								</Card>
							</Col>
						</Row>
					</Container>
				</section>

				{/* Contacto */}
				<section id="contact" className="py-5 bg-dark text-light text-center">
					<Container>
						<h2 className="mb-4 text-info">Contacto</h2>
						<p className="mx-auto mb-4" style={{ maxWidth: "600px" }}>
							¿Quieres trabajar conmigo o tienes alguna pregunta? ¡Envíame un mensaje!
						</p>
						<Button
							href="mailto:tucorreo@example.com"
							variant="info"
							className="fw-bold"
							style={{ color: "#0f0f0f" }}
						>
							Escríbeme
						</Button>
					</Container>
				</section>
			</div>
		</div>
	);
};

export default HomeScreen;
