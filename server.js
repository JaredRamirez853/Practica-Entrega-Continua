const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Entrega Continua</title>

            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, Helvetica, sans-serif;
                    min-height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    background: #0f172a;
                    color: #e2e8f0;
                    padding: 20px;
                }

                .container {
                    width: 100%;
                    max-width: 650px;
                    background: #1e293b;
                    border: 1px solid #334155;
                    border-radius: 20px;
                    padding: 45px;
                    text-align: center;
                    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
                }

                .icon {
                    width: 75px;
                    height: 75px;
                    margin: 0 auto 25px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    background: #2563eb;
                    border-radius: 18px;
                    font-size: 36px;
                }

                h1 {
                    font-size: 42px;
                    margin-bottom: 15px;
                    color: #ffffff;
                }

                .description {
                    font-size: 18px;
                    line-height: 1.6;
                    color: #94a3b8;
                    margin-bottom: 30px;
                }

                .status {
                    display: inline-block;
                    padding: 8px 18px;
                    border-radius: 50px;
                    background: #064e3b;
                    color: #6ee7b7;
                    font-size: 14px;
                    font-weight: bold;
                    margin-bottom: 30px;
                }

                .technologies {
                    border-top: 1px solid #334155;
                    padding-top: 25px;
                }

                .technologies h2 {
                    font-size: 16px;
                    margin-bottom: 15px;
                    color: #cbd5e1;
                }

                .tags {
                    display: flex;
                    justify-content: center;
                    flex-wrap: wrap;
                    gap: 10px;
                }

                .tag {
                    background: #334155;
                    color: #cbd5e1;
                    padding: 8px 14px;
                    border-radius: 8px;
                    font-size: 13px;
                }

                .footer {
                    margin-top: 30px;
                    font-size: 13px;
                    color: #64748b;
                }

                @media (max-width: 500px) {
                    .container {
                        padding: 30px 20px;
                    }

                    h1 {
                        font-size: 32px;
                    }

                    .description {
                        font-size: 16px;
                    }
                }
            </style>
        </head>

        <body>
            <main class="container">

                <div class="icon">✓</div>

                <h1>¡Hola Mundo!</h1>

                <p class="description">
                    Aplicación web desarrollada como parte de la
                    práctica de Entrega Continua.
                </p>

                <div class="status">
                    ● Aplicación en producción
                </div>

                <section class="technologies">
                    <h2>Tecnologías utilizadas</h2>

                    <div class="tags">
                        <span class="tag">Node.js</span>
                        <span class="tag">Express</span>
                        <span class="tag">Docker</span>
                        <span class="tag">Docker Hub</span>
                        <span class="tag">GitHub Actions</span>
                        <span class="tag">Render</span>
                    </div>
                </section>

                <p class="footer">
                    Desplegado automáticamente mediante GitHub Actions
                </p>

            </main>
        </body>
        </html>
    `);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});