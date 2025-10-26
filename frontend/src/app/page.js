"use client"
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
export default function Home() {

  function renderAsset(x, y) {


    const mapping = {
      "0,0": {
        "src": "/assets/r.png",
        "alt": "white-rook"
      },
      "7,0": {
        "src": "/assets/r.png",
        "alt": "white-rook"
      },
      "1,0": {
        "src": "/assets/n.png",
        "alt": "white-rook"
      },
      "6,0": {
        "src": "/assets/n.png",
        "alt": "white-rook"
      },
      "2,0": {
        "src": "/assets/b.png",
        "alt": "white-rook"
      },
      "5,0": {
        "src": "/assets/b.png",
        "alt": "white-rook"
      },
      "4,0": {
        "src": "/assets/k.png",
        "alt": "white-rook"
      },
      "3,0": {
        "src": "/assets/q.png",
        "alt": "white-rook"
      },



      "0,7": {
        "src": "/assets/R.png",
        "alt": "white-rook"
      },
      "7,7": {
        "src": "/assets/R.png",
        "alt": "white-rook"
      },
      "1,7": {
        "src": "/assets/N.png",
        "alt": "white-knight"
      },
      "6,7": {
        "src": "/assets/N.png",
        "alt": "white-knight"
      },
      "2,7": {
        "src": "/assets/B.png",
        "alt": "white-bishop"
      },
      "5,7": {
        "src": "/assets/B.png",
        "alt": "white-bishop"
      },
      "4,7": {
        "src": "/assets/K.png",
        "alt": "white-king"
      },
      "3,7": {
        "src": "/assets/Q.png",
        "alt": "white-rook"
      },
    }

    const key = `${x},${y}`
    if (key in mapping) {
      return <Image
        src={mapping[key]["src"]}
        height={72}
        width={72}
        alt={mapping[key]["alt"]}
      />
    }
    else if (y == 1 || y == 6) {
      return <Image
        src={y == 1 ? "/assets/p.png" : "/assets/P.png"}
        height={72}
        width={72}
        alt={y == 1 ? "black-pawn" : "white-pawn"}
      />
    }

    return
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="w-full max-w-5xl items-center justify-center flex flex-col">
        {/* render a simple chess board with coordinates */}

        <div className="grid grid-cols-9 grid-rows-9 gap-0 border-2 border-black">
          {[...Array(72)].map((_, i) => {
            const x = i % 8;
            const y = Math.floor(i / 8);
            const isBlack = (x + y) % 2 === 1;


            if (i >= 64) {
              return (
                <Fragment key={`fragment-y-${i}`}>
                  {x === 0 &&
                    <div
                      key={`blank`}
                      className={`w-25 h-25 flex justify-center items-center`}
                    >
                    </div>
                  }
                  <div
                    key={`coordinate-x-${x + 1}`}
                    className={`w-25 h-25 flex justify-center items-center`}
                  >
                    {String.fromCharCode(64 + x + 1)}
                  </div>
                </Fragment>
              )
            }
            return (
              <Fragment key={`fragment-${i}`}>
                {x === 0 &&
                  <div
                    key={`coordinate-y-${y + 1}`}
                    className={`w-25 h-25 flex justify-center items-center`}
                  >
                    {8 - y}
                  </div>
                }
                <div
                  key={i}
                  className={`w-25 h-25 flex justify-center items-center ${isBlack ? "bg-gray-800" : "bg-white"}`}
                >
                  {renderAsset(x, y)}
                </div>
              </Fragment>
            )
          })}
        </div>
        <div className="w-50 h-10 flex justify-center items-center">
          <Link
            href={`/play`}
            className="h-full w-full"
          >
          
          <button 
            type="button" 
            className="h-full w-full focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
          >
               Play Now 
          </button>
          </Link>
        </div>
        <footer className="pt-20">
          chess by Osaf Ali Sayed
        </footer>
      </div>
    </main>
  );
}
