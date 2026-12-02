

CREATE TABLE felhasznalo (
    id INT NOT NULL AUTO_INCREMENT,
    felhasznalonev VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    jelszo_hash VARCHAR(255) NOT NULL,
    szerep ENUM('diak', 'tanar') NOT NULL,
    fiok_allapot ENUM('aktiv', 'felfuggesztett', 'torolt') NOT NULL DEFAULT 'aktiv',
    email_megerositve BOOLEAN NOT NULL DEFAULT FALSE,
    megerosito_kod VARCHAR(64) NULL,
    megerosito_kod_lejarat DATETIME NULL,
    bemutatkozas TEXT NULL,
    jovahagyasi_allapot ENUM('varakozik', 'jovahagyva', 'elutasitva') NULL,
    figyelmeztetes_szamlalo INT NOT NULL DEFAULT 0,
    regisztracio_idopontja DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_felhasznalo_felhasznalonev (felhasznalonev),
    UNIQUE KEY uq_felhasznalo_email (email),
    UNIQUE KEY uq_felhasznalo_megerosito_kod (megerosito_kod),

    -- a kód és a lejárata mindig együtt van kitöltve (vagy együtt üres)
    CONSTRAINT chk_felhasznalo_megerosito_kod
        CHECK ((megerosito_kod IS NULL) = (megerosito_kod_lejarat IS NULL)),
    -- jóváhagyási állapot csak tanárnál
    CONSTRAINT chk_felhasznalo_jovahagyas
        CHECK (szerep = 'tanar' OR jovahagyasi_allapot IS NULL),
    CONSTRAINT chk_felhasznalo_figyelmeztetes
        CHECK (figyelmeztetes_szamlalo >= 0)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_hungarian_ci;