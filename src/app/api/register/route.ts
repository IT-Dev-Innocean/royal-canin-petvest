import { NextResponse } from "next/server";
import type {
  RegistrationApiSuccess,
  RegistrationRequestBody,
  SocialMediaPlatform,
} from "@/types/registration";

const SOCIAL_PLATFORMS = new Set<SocialMediaPlatform>([
  "instagram",
  "facebook",
  "tiktok",
  "youtube",
  "x",
  "shopee",
  "lainnya",
]);

const GENDERS = new Set(["laki_laki", "perempuan", "lainnya"]);
const PET_SPECIES = new Set([
  "anjing",
  "kucing",
  "kelinci",
  "burung",
  "lainnya",
]);
const PET_GENDERS = new Set(["jantan", "betina", "tidak_diketahui"]);

function isValidBody(
  b: Partial<RegistrationRequestBody>,
): b is RegistrationRequestBody {
  if (
    typeof b.name !== "string" ||
    b.name.length === 0 ||
    typeof b.mobileNumber !== "string" ||
    b.mobileNumber.length === 0 ||
    typeof b.email !== "string" ||
    b.email.length === 0 ||
    typeof b.dateOfBirth !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(b.dateOfBirth) ||
    typeof b.gender !== "string" ||
    !GENDERS.has(b.gender) ||
    typeof b.address !== "string" ||
    b.address.length === 0 ||
    typeof b.province !== "string" ||
    b.province.length === 0 ||
    typeof b.city !== "string" ||
    b.city.length === 0 ||
    !Array.isArray(b.socialMediaUsed) ||
    !b.socialMediaUsed.every(
      (x): x is SocialMediaPlatform =>
        typeof x === "string" && SOCIAL_PLATFORMS.has(x as SocialMediaPlatform),
    ) ||
    typeof b.socialMediaUsername !== "string" ||
    typeof b.shopeeUsername !== "string" ||
    typeof b.petSpecies !== "string" ||
    !PET_SPECIES.has(b.petSpecies) ||
    typeof b.petGender !== "string" ||
    !PET_GENDERS.has(b.petGender) ||
    typeof b.petName !== "string" ||
    b.petName.length === 0 ||
    typeof b.petAge !== "number" ||
    !Number.isFinite(b.petAge) ||
    b.petAge < 1 ||
    !Number.isInteger(b.petAge) ||
    typeof b.agreedToPrivacy !== "boolean" ||
    b.agreedToPrivacy !== true ||
    typeof b.agreedToAdminOnly !== "boolean" ||
    b.agreedToAdminOnly !== true
  ) {
    return false;
  }

  const mobileDigits = b.mobileNumber.replace(/\D/g, "");
  if (mobileDigits.length < 10 || mobileDigits.length > 13) {
    return false;
  }

  return true;
}

/**
 * Mock layer — swap base URL to Laravel when ready:
 * process.env.REGISTRATION_API_URL ?? internal mock
 */
export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const body = json as Partial<RegistrationRequestBody>;

  if (!isValidBody(body)) {
    return NextResponse.json(
      {
        success: false,
        message: "Validasi gagal. Pastikan semua field wajib diisi dan persetujuan privasi dicentang.",
        errors: {
          form: ["Incomplete or invalid payload"],
        },
      },
      { status: 422 },
    );
  }

  const payload: RegistrationApiSuccess = {
    success: true,
    message: "Registrasi berhasil (mock). Data siap diteruskan ke Laravel.",
    data: {
      registrationId: `mock-${crypto.randomUUID()}`,
      submittedAt: new Date().toISOString(),
    },
  };

  return NextResponse.json(payload, { status: 201 });
}
