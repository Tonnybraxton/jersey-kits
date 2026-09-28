import { randomBytes, scryptSync } from "node:crypto";

import { PrismaClient } from "@prisma/client";

import {
  clubs,
  competitionBadges,
  leagues,
  players,
  products,
  seasons,
} from "../src/data/catalog";

const prisma = new PrismaClient();

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

async function main() {
  const countries = [
    ["KE", "Kenya"],
    ["GB", "United Kingdom"],
    ["ES", "Spain"],
    ["IT", "Italy"],
    ["DE", "Germany"],
    ["FR", "France"],
    ["NO", "Norway"],
    ["EG", "Egypt"],
  ] as const;
  for (const [code, name] of countries)
    await prisma.country.upsert({
      where: { code },
      update: { name },
      create: { code, name },
    });

  for (const league of leagues) {
    await prisma.league.upsert({
      where: { slug: league.slug },
      update: {
        name: league.name,
        countryName: league.country,
        accentColor: league.accent,
        description: league.description,
        heroImageUrl: league.image,
        active: true,
        featured: true,
      },
      create: {
        name: league.name,
        slug: league.slug,
        countryName: league.country,
        accentColor: league.accent,
        description: league.description,
        heroImageUrl: league.image,
        active: true,
        featured: true,
      },
    });
  }

  for (const season of seasons.filter((item) => item.slug !== "retro")) {
    const [startLabel, endLabel] = season.name.split("/");
    const startYear = Number(startLabel);
    const endYear = 2000 + Number(endLabel);
    await prisma.season.upsert({
      where: { slug: season.slug },
      update: {
        name: season.name,
        startYear,
        endYear,
        current: season.current,
        featured: season.featured,
      },
      create: {
        name: season.name,
        slug: season.slug,
        startYear,
        endYear,
        current: season.current,
        featured: season.featured,
      },
    });
  }
  await prisma.season.upsert({
    where: { slug: "retro" },
    update: { name: "Retro", startYear: 1900, endYear: 2024 },
    create: {
      name: "Retro",
      slug: "retro",
      startYear: 1900,
      endYear: 2024,
      featured: true,
    },
  });

  const manufacturerNames = [
    ...new Set(products.map((product) => product.manufacturer)),
  ];
  for (const name of manufacturerNames) {
    const slug = name.toLowerCase().replaceAll(" ", "-");
    await prisma.manufacturer.upsert({
      where: { slug },
      update: { name, active: true },
      create: { name, slug, active: true },
    });
  }

  const categoryNames = [
    "Jerseys",
    "Kids",
    "Retro",
    "Training",
    "Lifestyle",
    "Accessories",
    "Boots & Equipment",
    "Collectibles",
  ];
  for (const name of categoryNames) {
    const slug = name.toLowerCase().replaceAll(" & ", "-").replaceAll(" ", "-");
    await prisma.category.upsert({
      where: { slug },
      update: { name, active: true },
      create: { name, slug, active: true },
    });
  }

  const customOption =
    (await prisma.personalizationOption.findFirst({
      where: { name: "Custom name and number", mode: "CUSTOM" },
    })) ??
    (await prisma.personalizationOption.create({
      data: {
        name: "Custom name and number",
        mode: "CUSTOM",
        maxCharacters: 12,
        minNumber: 0,
        maxNumber: 99,
        allowedPattern: "^[A-Za-zÀ-ÖØ-öø-ÿ .'-]+$",
        price: 1800,
        currency: "KES",
      },
    }));
  const playerOption =
    (await prisma.personalizationOption.findFirst({
      where: { name: "Official player print", mode: "PLAYER" },
    })) ??
    (await prisma.personalizationOption.create({
      data: {
        name: "Official player print",
        mode: "PLAYER",
        maxCharacters: 20,
        minNumber: 0,
        maxNumber: 99,
        price: 1800,
        currency: "KES",
      },
    }));

  for (const size of [
    "XS",
    "S",
    "M",
    "L",
    "XL",
    "2XL",
    "3-4Y",
    "5-6Y",
    "7-8Y",
    "9-10Y",
    "11-12Y",
  ]) {
    await prisma.size.upsert({
      where: { code: size },
      update: { name: size },
      create: {
        name: size,
        code: size,
        group: size.includes("Y") ? "Kids" : "Adult",
      },
    });
  }

  for (const club of clubs) {
    const league = await prisma.league.findUniqueOrThrow({
      where: { slug: club.leagueSlug },
    });
    const countryCode =
      club.country === "England"
        ? "GB"
        : club.country === "Spain"
          ? "ES"
          : club.country === "Italy"
            ? "IT"
            : club.country === "Germany"
              ? "DE"
              : "FR";
    const country = await prisma.country.findUniqueOrThrow({
      where: { code: countryCode },
    });
    await prisma.club.upsert({
      where: { slug: club.slug },
      update: {
        name: club.name,
        shortName: club.shortName,
        leagueId: league.id,
        countryId: country.id,
        crestUrl: club.crest,
        primaryColor: club.primaryColor,
        secondaryColor: club.secondaryColor,
        featured: club.featured,
        active: true,
      },
      create: {
        name: club.name,
        shortName: club.shortName,
        slug: club.slug,
        leagueId: league.id,
        countryId: country.id,
        crestUrl: club.crest,
        primaryColor: club.primaryColor,
        secondaryColor: club.secondaryColor,
        featured: club.featured,
        active: true,
      },
    });
  }

  for (const player of players) {
    const club = await prisma.club.findUniqueOrThrow({
      where: { slug: player.clubSlug },
    });
    const country = await prisma.country.findFirst({
      where: { name: player.country },
    });
    await prisma.player.upsert({
      where: { slug: player.slug },
      update: {
        name: player.name,
        clubId: club.id,
        countryId: country?.id,
        number: player.number,
        position: player.position,
        imageUrl: player.image,
        active: true,
        featured: true,
      },
      create: {
        name: player.name,
        slug: player.slug,
        clubId: club.id,
        countryId: country?.id,
        number: player.number,
        position: player.position,
        imageUrl: player.image,
        active: true,
        featured: true,
      },
    });
  }

  for (const product of products) {
    const club = product.clubSlug
      ? await prisma.club.findUnique({ where: { slug: product.clubSlug } })
      : null;
    const league = product.leagueSlug
      ? await prisma.league.findUnique({ where: { slug: product.leagueSlug } })
      : null;
    const season = await prisma.season.findUniqueOrThrow({
      where: {
        slug:
          product.season === "Retro"
            ? "retro"
            : product.season.replace("/", "-"),
      },
    });
    const manufacturer = await prisma.manufacturer.findUniqueOrThrow({
      where: { slug: product.manufacturer.toLowerCase().replaceAll(" ", "-") },
    });
    const category = await prisma.category.findUniqueOrThrow({
      where: { slug: product.category.toLowerCase().replaceAll(" ", "-") },
    });
    const record = await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        description: product.description,
        shortDescription: product.shortDescription,
        clubId: club?.id,
        leagueId: league?.id,
        seasonId: season.id,
        manufacturerId: manufacturer.id,
        categoryId: category.id,
        productType: product.productType,
        kitType: product.kitType,
        audience: product.audience,
        sleeveType: product.sleeve,
        version: product.version,
        basePrice: product.basePrice,
        salePrice: product.salePrice,
        currency: product.currency,
        status: "ACTIVE",
        inventoryTier: product.inventoryTier,
        featured: product.featured,
        isNew: product.badge === "NEW",
        bestseller: product.badge === "BESTSELLER",
        limitedEdition: product.badge === "LIMITED",
        officiallyLicensedProduct: product.officiallyLicensedProduct,
        authorizedRetailer: product.authorizedRetailer,
        authenticityNotes: product.authenticityNotes,
        careInstructions: product.careInstructions,
        materialDescription: product.materialDescription,
      },
      create: {
        name: product.name,
        slug: product.slug,
        description: product.description,
        shortDescription: product.shortDescription,
        clubId: club?.id,
        leagueId: league?.id,
        seasonId: season.id,
        manufacturerId: manufacturer.id,
        categoryId: category.id,
        productType: product.productType,
        kitType: product.kitType,
        audience: product.audience,
        sleeveType: product.sleeve,
        version: product.version,
        skuRoot: product.variants[0].sku.split("-").slice(0, -1).join("-"),
        basePrice: product.basePrice,
        salePrice: product.salePrice,
        currency: product.currency,
        status: "ACTIVE",
        inventoryTier: product.inventoryTier,
        featured: product.featured,
        isNew: product.badge === "NEW",
        bestseller: product.badge === "BESTSELLER",
        limitedEdition: product.badge === "LIMITED",
        officiallyLicensedProduct: product.officiallyLicensedProduct,
        authorizedRetailer: product.authorizedRetailer,
        authenticityNotes: product.authenticityNotes,
        careInstructions: product.careInstructions,
        materialDescription: product.materialDescription,
      },
    });
    await prisma.productImage.deleteMany({ where: { productId: record.id } });
    await prisma.productImage.createMany({
      data: product.images.map((url, index) => ({
        productId: record.id,
        url,
        alt: `${product.name} ${index === 0 ? "front" : index === 1 ? "back" : "editorial"} view`,
        type: index === 0 ? "FRONT" : index === 1 ? "BACK" : "DETAIL",
        sortOrder: index,
      })),
    });
    if (product.personalization) {
      const customLink = await prisma.productPersonalization.findFirst({
        where: {
          productId: record.id,
          optionId: customOption.id,
          playerId: null,
        },
      });
      if (!customLink)
        await prisma.productPersonalization.create({
          data: { productId: record.id, optionId: customOption.id },
        });
      const eligiblePlayers = product.clubSlug
        ? players.filter((player) => player.clubSlug === product.clubSlug)
        : [];
      for (const eligiblePlayer of eligiblePlayers) {
        const player = await prisma.player.findUniqueOrThrow({
          where: { slug: eligiblePlayer.slug },
        });
        const existing = await prisma.productPersonalization.findFirst({
          where: {
            productId: record.id,
            optionId: playerOption.id,
            playerId: player.id,
          },
        });
        if (!existing)
          await prisma.productPersonalization.create({
            data: {
              productId: record.id,
              optionId: playerOption.id,
              playerId: player.id,
            },
          });
      }
    }
    for (const variant of product.variants) {
      const size = await prisma.size.findUniqueOrThrow({
        where: { code: variant.size },
      });
      await prisma.productVariant.upsert({
        where: { sku: variant.sku },
        update: {
          productId: record.id,
          sizeId: size.id,
          available: variant.status !== "OUT_OF_STOCK",
          inventory: {
            upsert: {
              create: {
                stockQuantity: variant.stock,
                reservedQuantity: variant.reserved,
                status: variant.status,
              },
              update: {
                stockQuantity: variant.stock,
                reservedQuantity: variant.reserved,
                status: variant.status,
              },
            },
          },
        },
        create: {
          productId: record.id,
          sku: variant.sku,
          sizeId: size.id,
          available: variant.status !== "OUT_OF_STOCK",
          inventory: {
            create: {
              stockQuantity: variant.stock,
              reservedQuantity: variant.reserved,
              status: variant.status,
            },
          },
        },
      });
    }
  }

  const competition = await prisma.competition.upsert({
    where: { slug: "development-competition" },
    update: { name: "Competition Badges", active: true },
    create: { name: "Competition Badges", slug: "development-competition" },
  });
  for (const badge of competitionBadges) {
    await prisma.badge.upsert({
      where: { slug: badge.id },
      update: {
        name: badge.name,
        price: badge.price,
        currency: badge.currency,
        competitionId: competition.id,
      },
      create: {
        name: badge.name,
        slug: badge.id,
        price: badge.price,
        currency: badge.currency,
        competitionId: competition.id,
      },
    });
  }
  for (const product of products) {
    const record = await prisma.product.findUniqueOrThrow({
      where: { slug: product.slug },
    });
    for (const badgeSlug of product.compatibleBadges) {
      const badge = await prisma.badge.findUniqueOrThrow({
        where: { slug: badgeSlug },
      });
      await prisma.productBadgeCompatibility.upsert({
        where: {
          productId_badgeId: { productId: record.id, badgeId: badge.id },
        },
        update: {},
        create: { productId: record.id, badgeId: badge.id },
      });
    }
  }

  const nairobi = await prisma.shippingZone.upsert({
    where: { id: "zone-nairobi" },
    update: {
      name: "Nairobi",
      countries: ["KE"],
      counties: ["Nairobi"],
      active: true,
    },
    create: {
      id: "zone-nairobi",
      name: "Nairobi",
      countries: ["KE"],
      counties: ["Nairobi"],
    },
  });
  await prisma.shippingRate.upsert({
    where: { zoneId_code: { zoneId: nairobi.id, code: "NAIROBI_SAME_DAY" } },
    update: { price: 450 },
    create: {
      zoneId: nairobi.id,
      name: "Nairobi same-day",
      code: "NAIROBI_SAME_DAY",
      price: 450,
      currency: "KES",
      estimatedMinDays: 0,
      estimatedMaxDays: 1,
    },
  });

  const adminEmail = process.env.SEED_ADMIN_EMAIL;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    await prisma.user.upsert({
      where: { email: adminEmail.toLowerCase() },
      update: {
        role: "SUPER_ADMIN",
        passwordHash: hashPassword(adminPassword),
        status: "ACTIVE",
      },
      create: {
        email: adminEmail.toLowerCase(),
        name: "Store Administrator",
        role: "SUPER_ADMIN",
        passwordHash: hashPassword(adminPassword),
      },
    });
    console.info(`Development administrator ensured: ${adminEmail}`);
  } else {
    console.info(
      "Admin not seeded. Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to create one securely.",
    );
  }

  console.info(
    `Seeded ${leagues.length} leagues, ${clubs.length} clubs, ${players.length} players and ${products.length} products.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
