import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import * as http from "http";
import { readFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const PORT = 3000;

const mcpServer = new McpServer({
  name: "mcpinegimujeres",
  version: "1.0.0",
});

const transport = new WebStandardStreamableHTTPServerTransport({
  sessionIdGenerator: () => crypto.randomUUID(),
});

mcpServer.resource(
  "tasa-absorcion-nivel-educativo",
  "sep://tasa-absorcion-nivel-educativo",
  {
    description:
      "TASA DE ABSORCIÓN POR NIVEL EDUCATIVO. SEP. Formato 911, Ciclos escolares 2012-2013 a 2024-2025.",
    mimeType: "text/csv",
  },
  async () => {
    const csv = await readFile(
      join(__dirname, "resources", "tasa-absorcion-nivel-educativo.csv"),
      "utf-8"
    );
    return {
      contents: [
        {
          uri: "sep://tasa-absorcion-nivel-educativo",
          mimeType: "text/csv",
          text: csv,
        },
      ],
    };
  }
);

mcpServer.resource(
  "tasa-abandono-nivel-educativo",
  "sep://tasa-abandono-nivel-educativo",
  {
    description:
      "TASA DE ABANDONO ESCOLAR POR NIVEL EDUCATIVO. SEP. Formato 911, Ciclos escolares 2012-2013 a 2023-2024.",
    mimeType: "text/csv",
  },
  async () => {
    const csv = await readFile(
      join(__dirname, "resources", "tasa-abandono-nivel-educativo.csv"),
      "utf-8"
    );
    return {
      contents: [
        {
          uri: "sep://tasa-abandono-nivel-educativo",
          mimeType: "text/csv",
          text: csv,
        },
      ],
    };
  }
);


mcpServer.resource(
  "eficiencia-terminal-nivel-educativo",
  "sep://eficiencia-terminal-nivel-educativo",
  {
    description:
      "EFICIENCIA TERMINAL POR NIVEL EDUCATIVO. SEP. Formato 911, Ciclos escolares 2012-2013 a 2023-2024.",
    mimeType: "text/csv",
  },
  async () => {
    const csv = await readFile(
      join(__dirname, "resources", "eficiencia-terminal-nivel-educativo.csv"),
      "utf-8"
    );
    return {
      contents: [
        {
          uri: "sep://eficiencia-terminal-nivel-educativo",
          mimeType: "text/csv",
          text: csv,
        },
      ],
    };
  }
);


mcpServer.resource(
  "porcentaje-poblacion-nivel-escolaridad",
  "inegi://porcentaje-poblacion-nivel-escolaridad",
  {
    description:
      "PORCENTAJE DE LA POBLACIÓN DE 5 Y MÁS AÑOS SEGÚN NIVEL DE ESCOLARIDAD. INEGI. Censos de Población y Vivienda, 1990, 2000, 2010 y 2020. Conteos de Población y Vivienda, 1995 y 2005. Encuesta Intercensal, 2015.",
    mimeType: "text/csv",
  },
  async () => {
    const csv = await readFile(
      join(__dirname, "resources", "porcentaje-poblacion-nivel-escolaridad.csv"),
      "utf-8"
    );
    return {
      contents: [
        {
          uri: "inegi://porcentaje-poblacion-nivel-escolaridad",
          mimeType: "text/csv",
          text: csv,
        },
      ],
    };
  }
);

mcpServer.resource(
  "porcentaje-poblacion-condicion-leer-escribir",
  "inegi://porcentaje-poblacion-condicion-leer-escribir",
  {
    description:
      "PORCENTAJE DE LA POBLACIÓN DE 6 Y MÁS AÑOS SEGÚN CONDICIÓN PARA LEER Y ESCRIBIR. INEGI. Censos de Población y Vivienda, 1990, 2000, 2010 y 2020. Conteos de Población y Vivienda, 1995 y 2005. Encuesta Intercensal 2015.",
    mimeType: "text/csv",
  },
  async () => {
    const csv = await readFile(
      join(__dirname, "resources", "porcentaje-poblacion-condicion-leer-escribir.csv"),
      "utf-8"
    );
    return {
      contents: [
        {
          uri: "inegi://porcentaje-poblacion-condicion-leer-escribir",
          mimeType: "text/csv",
          text: csv,
        },
      ],
    };
  }
);

mcpServer.resource(
  "tasa-cobertura-nivel-educativo",
  "conapo://tasa-cobertura-nivel-educativo",
  {
    description:
      "TASA DE COBERTURA POR NIVEL EDUCATIVO. CONAPO. Conciliación Demográfica de 1950 a 2019 y Proyecciones de la población 2020 a 2070.",
    mimeType: "text/csv",
  },
  async () => {
    const csv = await readFile(
      join(__dirname, "resources", "tasa-cobertura-nivel-educativo.csv"),
      "utf-8"
    );
    return {
      contents: [
        {
          uri: "conapo://tasa-cobertura-nivel-educativo",
          mimeType: "text/csv",
          text: csv,
        },
      ],
    };
  }
);

mcpServer.resource(
  "tasa-reprobacion-nivel-educativo",
  "sep://tasa-reprobacion-nivel-educativo",
  {
    description:
      "TASA DE REPROBACIÓN ESCOLAR POR NIVEL EDUCATIVO. SEP. Formato 911, Ciclos escolares 2012-2013 a 2023-2024.",
    mimeType: "text/csv",
  },
  async () => {
    const csv = await readFile(
      join(__dirname, "resources", "tasa-reprobacion-nivel-educativo.csv"),
      "utf-8"
    );
    return {
      contents: [
        {
          uri: "sep://tasa-reprobacion-nivel-educativo",
          mimeType: "text/csv",
          text: csv,
        },
      ],
    };
  }
);

mcpServer.resource(
  "anios-promedio-escolaridad-15-mas",
  "inegi://anios-promedio-escolaridad-15-mas",
  {
    description:
      "AÑOS PROMEDIO DE ESCOLARIDAD DE LA POBLACIÓN DE 15 AÑOS Y MÁS. INEGI. Censos de Población y Vivienda, 1990, 2000, 2010 y 2020. Conteos de Población y Vivienda, 1995 y 2005. Encuesta Intercensal, 2015.",
    mimeType: "text/csv",
  },
  async () => {
    const csv = await readFile(
      join(__dirname, "resources", "anios-promedio-escolaridad-15-mas.csv"),
      "utf-8"
    );
    return {
      contents: [
        {
          uri: "inegi://anios-promedio-escolaridad-15-mas",
          mimeType: "text/csv",
          text: csv,
        },
      ],
    };
  }
);

mcpServer.resource(
  "porcentaje-poblacion-asistencia-escolar",
  "inegi://porcentaje-poblacion-asistencia-escolar",
  {
    description:
      "PORCENTAJE DE LA POBLACIÓN DE 5 Y MÁS AÑOS SEGÚN CONDICIÓN DE ASISTENCIA ESCOLAR. INEGI. Censos de Población y Vivienda, 1990, 2000, 2010 y 2020. Conteos de Población y Vivienda, 1995 y 2005. Encuesta Intercensal, 2015.",
    mimeType: "text/csv",
  },
  async () => {
    const csv = await readFile(
      join(__dirname, "resources", "porcentaje-poblacion-asistencia-escolar.csv"),
      "utf-8"
    );
    return {
      contents: [
        {
          uri: "inegi://porcentaje-poblacion-asistencia-escolar",
          mimeType: "text/csv",
          text: csv,
        },
      ],
    };
  }
);

mcpServer.tool(
  "fuente-indicadores-educacion",
  "Devuelve información sobre la fuente de los indicadores de educación: nombre del sistema, URL, indicadores disponibles, fecha de actualización y descripción.",
  {},
  async () => ({
    content: [
      {
        type: "text" as const,
        text: JSON.stringify({
          nombre: "Sistema Integrado de Estadísticas sobre Violencia Contra las Mujeres",
          url: "https://sc.inegi.org.mx/SIESVIM1/",
          indicadores: "Indicadores provenientes de la Secretaría de Educación Pública. Formato 911.",
          fecha_actualizacion: "23 de enero de 2026",
          descripcion:
            "Poner a disposición de la sociedad en una misma herramienta de consulta y de manera integrada un conjunto amplio de estadísticas derivadas de las principales fuentes de información del país que permitan caracterizar la violencia ejercida en contra de las mujeres, y el contexto y la magnitud e intensidad en la que ocurre. Ello con el fin de que este instrumento sirva para apoyar y sustentar la definición, seguimiento y evaluación de políticas públicas encaminadas a erradicar la violencia contra las mujeres. Asimismo, permite caracterizar el contexto económico, demográfico y sociocultural en el que viven las mujeres y se reproducen los fenómenos de violencia.",
        }, null, 2),
      },
    ],
  })
);

async function csvResource(uri: string, filename: string) {
  const text = await readFile(
    join(__dirname, "resources", filename),
    "utf-8"
  );
  return {
    role: "user" as const,
    content: {
      type: "resource" as const,
      resource: { uri, mimeType: "text/csv", text },
    },
  };
}

mcpServer.prompt(
  "brecha-genero-absorcion-educativa",
  "Analiza la brecha de género en la tasa de absorción por nivel educativo (secundaria, media superior y superior) a lo largo de los ciclos escolares disponibles. Identifica en qué niveles las mujeres superan o están por debajo de los hombres y cómo ha evolucionado esa diferencia.",
  async () => ({
    messages: [
      await csvResource("sep://tasa-absorcion-nivel-educativo", "tasa-absorcion-nivel-educativo.csv"),
      {
        role: "user" as const,
        content: {
          type: "text" as const,
          text: "Con base en los datos de tasa de absorción por nivel educativo, analiza la brecha de género entre mujeres y hombres en secundaria, media superior y superior. ¿En qué niveles las mujeres tienen mayor absorción? ¿Cómo ha cambiado la brecha a lo largo del tiempo? Identifica tendencias, puntos de inflexión y qué factores estructurales podrían explicar los patrones observados.",
        },
      },
    ],
  })
);

mcpServer.prompt(
  "impacto-pandemia-educacion-mujeres",
  "Evalúa el impacto de la pandemia de COVID-19 (2020-2021) en los indicadores educativos de las mujeres: tasa de absorción, abandono escolar y eficiencia terminal. Compara los valores pre y post pandemia para medir la recuperación.",
  async () => ({
    messages: [
      await csvResource("sep://tasa-absorcion-nivel-educativo", "tasa-absorcion-nivel-educativo.csv"),
      await csvResource("sep://tasa-abandono-nivel-educativo", "tasa-abandono-nivel-educativo.csv"),
      await csvResource("sep://eficiencia-terminal-nivel-educativo", "eficiencia-terminal-nivel-educativo.csv"),
      {
        role: "user" as const,
        content: {
          type: "text" as const,
          text: "Analiza el impacto de la pandemia de COVID-19 en la educación de las mujeres mexicanas. Compara los indicadores del ciclo 2019-2020 contra 2020-2021 y 2021-2022. ¿Qué nivel educativo sufrió mayor retroceso para las mujeres? ¿La recuperación post-pandemia fue equitativa entre géneros? Destaca si la brecha de género se amplió o redujo como consecuencia de la crisis sanitaria.",
        },
      },
    ],
  })
);

mcpServer.prompt(
  "evolucion-historica-escolaridad-femenina",
  "Examina la evolución histórica de la escolaridad femenina en México desde 1990 hasta 2020, cruzando los años promedio de escolaridad con el porcentaje de asistencia escolar y el nivel de escolaridad alcanzado.",
  async () => ({
    messages: [
      await csvResource("inegi://años-promedio-escolaridad-15-mas", "años-promedio-escolaridad-15-mas.csv"),
      await csvResource("inegi://porcentaje-poblacion-nivel-escolaridad", "porcentaje-poblacion-nivel-escolaridad.csv"),
      await csvResource("inegi://porcentaje-poblacion-asistencia-escolar", "porcentaje-poblacion-asistencia-escolar.csv"),
      {
        role: "user" as const,
        content: {
          type: "text" as const,
          text: "Describe la evolución histórica de la escolaridad de las mujeres en México entre 1990 y 2020. ¿Cuántos años promedio de escolaridad ganaron las mujeres en ese periodo comparado con los hombres? ¿Qué nivel educativo concentra el mayor avance femenino? ¿En qué momentos censales se registraron los saltos más significativos y a qué políticas públicas podrían atribuirse?",
        },
      },
    ],
  })
);

mcpServer.prompt(
  "alfabetizacion-brecha-genero",
  "Analiza la evolución de la alfabetización femenina en México desde 1990 hasta 2020 y cuantifica la reducción de la brecha de género en la condición de saber leer y escribir.",
  async () => ({
    messages: [
      await csvResource("inegi://porcentaje-poblacion-condicion-leer-escribir", "porcentaje-poblacion-condicion-leer-escribir.csv"),
      {
        role: "user" as const,
        content: {
          type: "text" as const,
          text: "Analiza la condición de alfabetización de la población de 6 años y más en México con perspectiva de género. ¿Cuál era la brecha entre mujeres y hombres que saben leer y escribir en 1990 y cómo cambió hacia 2020? ¿En qué grupos de edad persiste mayor rezago femenino? ¿Qué regiones o contextos sociodemográficos podrían concentrar el analfabetismo femenino residual?",
        },
      },
    ],
  })
);

mcpServer.prompt(
  "abandono-escolar-femenino-causas-tendencias",
  "Examina las tendencias de abandono escolar femenino por nivel educativo y ciclo escolar. Identifica en qué nivel educativo las mujeres abandonan más y si la brecha con los hombres se amplía o reduce.",
  async () => ({
    messages: [
      await csvResource("sep://tasa-abandono-nivel-educativo", "tasa-abandono-nivel-educativo.csv"),
      await csvResource("sep://tasa-reprobacion-nivel-educativo", "tasa-reprobacion-nivel-educativo.csv"),
      {
        role: "user" as const,
        content: {
          type: "text" as const,
          text: "Analiza las tasas de abandono y reprobación escolar con enfoque de género. ¿En qué nivel educativo las mujeres presentan mayor abandono? ¿Existe relación entre reprobación y abandono posterior para las mujeres? ¿En qué ciclos escolares se observaron los picos de abandono femenino y qué eventos coyunturales (económicos, sociales, pandemia) podrían explicarlos?",
        },
      },
    ],
  })
);

mcpServer.prompt(
  "cobertura-educativa-proyecciones-equidad",
  "Evalúa la tasa de cobertura educativa por nivel y su proyección hacia 2070, analizando si las tendencias actuales garantizan la equidad de género en el acceso educativo a largo plazo.",
  async () => ({
    messages: [
      await csvResource("conapo://tasa-cobertura-nivel-educativo", "tasa-cobertura-nivel-educativo.csv"),
      await csvResource("sep://tasa-absorcion-nivel-educativo", "tasa-absorcion-nivel-educativo.csv"),
      {
        role: "user" as const,
        content: {
          type: "text" as const,
          text: "Con base en las tasas de cobertura educativa de CONAPO y las tasas de absorción de la SEP, evalúa si México va en camino a lograr la equidad de género en el acceso educativo. ¿Qué nivel educativo presenta mayor riesgo de rezago femenino hacia 2030 y 2050? ¿Qué intervenciones de política pública serían necesarias para cerrar las brechas proyectadas?",
        },
      },
    ],
  })
);

mcpServer.prompt(
  "eficiencia-terminal-trayectoria-educativa-mujeres",
  "Analiza la eficiencia terminal femenina por nivel educativo como indicador de la capacidad del sistema educativo para retener y graduar a las mujeres que ingresan.",
  async () => ({
    messages: [
      await csvResource("sep://eficiencia-terminal-nivel-educativo", "eficiencia-terminal-nivel-educativo.csv"),
      await csvResource("sep://tasa-absorcion-nivel-educativo", "tasa-absorcion-nivel-educativo.csv"),
      {
        role: "user" as const,
        content: {
          type: "text" as const,
          text: "Analiza la trayectoria educativa de las mujeres en México cruzando la eficiencia terminal con la absorción por nivel. ¿Las mujeres que absorbe el sistema logran concluir sus estudios en mayor proporción que los hombres? ¿En qué nivel se produce la mayor pérdida de alumnas? Construye un diagnóstico de la capacidad del sistema educativo mexicano para retener a las mujeres a lo largo de toda su trayectoria escolar.",
        },
      },
    ],
  })
);

async function start() {
  await mcpServer.connect(transport);

  const httpServer = http.createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      chunks.push(chunk);
    }
    const body = Buffer.concat(chunks);

    const url = new URL(req.url!, `http://${req.headers.host}`);
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (Array.isArray(value)) {
        value.forEach((v) => headers.append(key, v));
      } else if (value !== undefined) {
        headers.set(key, value);
      }
    }

    const webRequest = new Request(url.toString(), {
      method: req.method,
      headers,
      body: body.length > 0 ? body : undefined,
    });

    const webResponse = await transport.handleRequest(webRequest);

    res.writeHead(
      webResponse.status,
      Object.fromEntries(webResponse.headers.entries())
    );

    if (webResponse.body) {
      const reader = webResponse.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(value);
      }
    }

    res.end();
  });

  httpServer.listen(PORT, () => {
    console.log(`MCP server running on http://localhost:${PORT}/mcp`);
  });
}

start().catch(console.error);
