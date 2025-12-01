import { PrismaClient } from "@prisma/client"
import { PrismaService } from "src/prisma/prisma.service"

const prisma = new PrismaClient()

async function main() {
    await prisma.parkir.createMany({
            data: [
                    {
                        "platNomor": "B 1234 KJ",
                        "jenisKendaraan": "roda4",
                        "durasi": 3,
                        "total": 14000
                    },
                    {
                        "platNomor": "N 8891 QA",
                        "jenisKendaraan": "roda2",
                        "durasi": 2,
                        "total": 5000
                    },
                    {
                        "platNomor": "D 5512 RX",
                        "jenisKendaraan": "roda4",
                        "durasi": 6,
                        "total": 26000
                    },
                    {
                        "platNomor": "L 7720 MK",
                        "jenisKendaraan": "roda2",
                        "durasi": 1,
                        "total": 3000
                    },
                    {
                        "platNomor": "F 9802 UI",
                        "jenisKendaraan": "roda4",
                        "durasi": 4,
                        "total": 18000
                    },
                    {
                        "platNomor": "AB 4432 PT",
                        "jenisKendaraan": "roda4",
                        "durasi": 5,
                        "total": 22000
                    },
                    {
                        "platNomor": "H 1123 VB",
                        "jenisKendaraan": "roda2",
                        "durasi": 7,
                        "total": 15000
                    },
                    {
                        "platNomor": "AD 3319 ZT",
                        "jenisKendaraan": "roda4",
                        "durasi": 2,
                        "total": 10000
                    },
                    {
                        "platNomor": "AG 7710 YS",
                        "jenisKendaraan": "roda2",
                        "durasi": 3,
                        "total": 7000
                    },
                    {
                        "platNomor": "B 9091 GF",
                        "jenisKendaraan": "roda4",
                        "durasi": 8,
                        "total": 34000
                    }
                    ]


        })
        console.log("Seed data parkir berhasil ditambahkan")
}

main()