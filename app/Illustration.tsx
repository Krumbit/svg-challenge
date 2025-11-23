"use client";

import { motion, useAnimation } from "motion/react";

export default function Illustration() {
  const controls = useAnimation();

  return (
    <motion.svg
      width="622"
      height="319"
      viewBox="0 0 622 319"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <motion.g clipPath="url(#clip0_5_45)">
        <motion.mask
          id="mask0_5_45"
          style={{ maskType: "luminance" }}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="622"
          height="319"
        >
          <motion.path
            d="M0 0H622V319H0V0Z"
            fill="white"
            style={{ fill: "white", fillOpacity: 1 }}
          />
        </motion.mask>

        <motion.g mask="url(#mask0_5_45)">
          <motion.g
            filter="url(#filter0_i_5_45)"
            className="cursor-pointer"
            onClick={() => controls.start("ball")}
          >
            <motion.path
              d="M245.559 146.249C255.049 145.152 263.917 149.461 269.085 156.735C273.049 150.648 279.594 146.305 287.374 145.406C299.731 143.977 311.034 151.715 314.485 163.229C328.314 161.685 340.799 171.612 342.399 185.447C343.07 191.181 341.75 196.971 338.66 201.847C342.781 205.889 345.386 211.224 346.04 216.959C347.64 230.793 337.75 243.306 323.935 244.959C323.202 256.956 313.963 267.069 301.606 268.498C293.826 269.397 286.464 266.663 281.216 261.641C277.844 269.902 270.193 276.122 260.703 277.219C252.267 278.194 244.322 274.897 239.031 269.043C234.896 273.831 229.111 276.889 222.826 277.607C210.47 279.035 199.166 271.297 195.714 259.784C181.887 261.325 169.404 251.399 167.805 237.566C167.133 231.833 168.452 226.044 171.541 221.168C167.42 217.125 164.814 211.789 164.16 206.054C162.56 192.22 172.45 179.707 186.264 178.053C186.997 166.055 196.238 155.942 208.595 154.514C214.878 153.78 221.207 155.436 226.325 159.153C230.141 152.246 237.124 147.224 245.559 146.249Z"
              fill="#F8F8F8"
              style={{
                fill: "#F8F8F8",
                fillOpacity: 1,
              }}
            />

            <motion.g
              stroke="#989898"
              strokeLinecap="round"
              strokeWidth="4.913"
              opacity="0.4"
            >
              <motion.path
                d="M241.381 239.059c-1.953-16.891-8.871-35.09-16.279-40.984"
                animate={controls}
                variants={{
                  ball: {
                    pathLength: [1, 0, 0, 1],
                    opacity: [1, 1, 0, 0, 1, 1],
                    transition: {
                      pathLength: {
                        delay: 0.12,
                        duration: 2.5,
                        times: [0, 0.15, 0.73, 0.9],
                        ease: "easeInOut",
                      },
                      opacity: {
                        delay: 0.12,
                        duration: 2.5,
                        times: [0, 0.12, 0.13, 0.75, 0.76, 0.9],
                        ease: "easeInOut",
                      },
                    },
                  },
                }}
              />
              <motion.path
                d="M270.666 235.673c-5.518-47.724-34.803-44.338-29.286 3.386"
                animate={controls}
                variants={{
                  ball: {
                    pathLength: [1, 0, 0, 1],
                    opacity: [1, 1, 0, 0, 1, 1],
                    transition: {
                      pathLength: {
                        delay: 0.32,
                        duration: 2,
                        times: [0, 0.25, 0.66, 0.88],
                        ease: "easeInOut",
                      },
                      opacity: {
                        delay: 0.32,
                        duration: 2,
                        times: [0, 0.22, 0.24, 0.68, 0.7, 0.88],
                        ease: "easeInOut",
                      },
                    },
                  },
                }}
              />
              <motion.path
                d="M290.19 233.416c-.817-7.068-2.502-12.369-4.561-15.959-6.79-11.837-17.656-5.085-14.962 18.216"
                animate={controls}
                variants={{
                  ball: {
                    pathLength: [1, 0, 0, 1],
                    opacity: [1, 1, 0, 0, 1, 1],
                    transition: {
                      pathLength: {
                        delay: 0.63,
                        duration: 1.5,
                        times: [0, 0.34, 0.4, 0.78],
                        ease: "easeInOut",
                      },
                      opacity: {
                        delay: 0.63,
                        duration: 1.5,
                        times: [0, 0.31, 0.33, 0.41, 0.43, 0.78],
                        ease: "easeInOut",
                      },
                    },
                  },
                }}
              />
            </motion.g>

            <motion.g filter="url(#filter3_i_5_45)">
              <motion.path
                d="M290.575 236.67C295.067 236.15 298.288 232.087 297.769 227.595C297.249 223.102 293.186 219.881 288.694 220.4C284.201 220.92 280.98 224.983 281.499 229.476C282.019 233.968 286.082 237.189 290.575 236.67Z"
                fill="#F8F8F8"
                style={{
                  fill: "#F8F8F8",
                  fillOpacity: 1,
                }}
              />
            </motion.g>

            <motion.path
              d="M290.292 234.229C293.437 233.866 295.692 231.021 295.328 227.877C294.964 224.732 292.12 222.477 288.976 222.841C285.831 223.205 283.576 226.049 283.94 229.193C284.304 232.338 287.148 234.593 290.292 234.229Z"
              stroke="#989898"
              style={{
                stroke: "#989898",
                strokeOpacity: 1,
              }}
              strokeWidth="4.913"
              strokeLinecap="round"
            />

            <motion.circle
              cx="0"
              cy="0"
              r="8.19"
              fill="#989898"
              style={{
                fill: "#989898",
                fillOpacity: 1,
                offsetPath:
                  "path('M289.69 228.7 C 289.373 226.348 287.688 221.047 285.629 217.457 C 278.839 205.620 267.973 212.372 270.667 235.673 C 265.149 187.949 235.864 191.335 241.381 239.059 C 239.428 222.168 232.510 203.969 215.102 188.075')",
                offsetDistance: "var(--offset-distance, 100%)",
                // @ts-expect-error -- CSS variable
                "--offset-distance": "100%",
              }}
              animate={controls}
              variants={{
                ball: {
                  "--offset-distance": ["100%", "0%", "0%", "100%"],
                  transition: {
                    duration: 2.5,
                    times: [0, 0.45, 0.5, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />
          </motion.g>

          <motion.g filter="url(#filter1_i_5_45)">
            <motion.path
              d="M203.013 302.85C208.179 302.252 211.883 297.58 211.286 292.414C210.688 287.247 206.016 283.543 200.849 284.14C195.683 284.738 191.979 289.41 192.576 294.577C193.174 299.743 197.846 303.447 203.013 302.85Z"
              fill="#F8F8F8"
              style={{
                fill: "#F8F8F8",
                fillOpacity: 1,
              }}
            />
          </motion.g>

          <motion.g filter="url(#filter2_i_5_45)">
            <motion.path
              d="M185.494 318.888C188.19 318.577 190.122 316.139 189.81 313.444C189.499 310.748 187.061 308.816 184.366 309.128C181.67 309.439 179.738 311.877 180.049 314.572C180.361 317.268 182.799 319.2 185.494 318.888Z"
              fill="#F8F8F8"
              style={{
                fill: "#F8F8F8",
                fillOpacity: 1,
              }}
            />
          </motion.g>

          <motion.g
            filter="url(#filter4_i_5_45)"
            onClick={() => controls.start("cursor")}
            className="cursor-pointer"
          >
            <motion.path
              d="M14.896 133.161C18.986 142.876 23.404 153.429 25.559 158.728C26.376 160.735 25.623 162.899 23.779 164.036L12.724 170.851C12.1186 171.224 11.6014 171.724 11.2082 172.317C10.8149 172.909 10.555 173.58 10.4463 174.283C10.3376 174.986 10.3828 175.704 10.5787 176.388C10.7746 177.071 11.1166 177.704 11.581 178.243L19.343 187.241C20.1107 188.131 20.5339 189.267 20.5357 190.443C20.5376 191.618 20.1179 192.755 19.353 193.648L1.33 214.675C-1.706 218.217 1.44 223.599 6.017 222.692L31.507 217.637C32.7324 217.394 34.0045 217.627 35.0644 218.288C36.1244 218.949 36.8926 219.989 37.213 221.197L41.123 235.937C42.02 239.313 46.053 240.702 48.838 238.594L60.702 229.615C61.5639 228.963 62.6169 228.613 63.6978 228.62C64.7787 228.626 65.8272 228.989 66.681 229.652L81.355 241.047C84.235 243.283 88.461 241.714 89.185 238.141L92.558 221.473C92.6935 220.803 92.9675 220.168 93.3623 219.61C93.7572 219.052 94.2642 218.582 94.851 218.231C95.4378 217.88 96.0914 217.655 96.77 217.571C97.4486 217.487 98.1373 217.546 98.792 217.743L115.478 222.771C119.946 224.117 123.598 219.062 120.917 215.243L106.333 194.467C105.622 193.454 105.319 192.211 105.485 190.985C105.652 189.758 106.274 188.64 107.229 187.853L123.308 174.603C126.166 172.248 125.491 167.7 122.074 166.276L109.154 160.892C108.069 160.441 107.183 159.615 106.655 158.566C106.127 157.517 105.992 156.313 106.276 155.173L111.604 133.701C112.734 129.15 107.454 125.754 103.781 128.669L84.191 144.216C81.632 146.247 77.841 145.261 76.595 142.242L70.042 126.36C68.562 122.774 63.705 122.236 61.477 125.412L51.871 139.105C51.1659 140.11 50.1101 140.814 48.9115 141.08C47.7129 141.345 46.4584 141.152 45.395 140.539L21.888 126.987C17.806 124.634 13.069 128.819 14.896 133.161Z"
              fill="#F8F8F8"
              style={{
                fill: "#F8F8F8",
                fillOpacity: 1,
              }}
            />

            <motion.path
              d="M58.533 194.44C60.229 194.622 61.298 192.663 60.228 191.335L49.256 177.717C48.6634 176.954 48.3942 175.989 48.5062 175.029C48.6182 174.069 49.1026 173.192 49.855 172.586C50.6074 171.98 51.5677 171.693 52.5292 171.788C53.4906 171.883 54.3765 172.352 54.9959 173.093L58.339 177.244C58.8318 177.856 59.4951 178.308 60.2449 178.542C60.9947 178.777 61.7973 178.784 62.551 178.562L70.6569 176.179C72.8593 175.532 75.2186 175.677 77.3256 176.587C79.4326 177.498 81.1546 179.117 82.193 181.164L84.957 186.616C85.7803 188.239 86.021 190.096 85.6387 191.876C85.2564 193.655 84.2743 195.249 82.857 196.391L74.65 203.002C73.7028 203.765 72.5928 204.301 71.4058 204.567C70.2188 204.834 68.9865 204.824 67.804 204.538L55.18 201.49C54.2672 201.269 53.4727 200.709 52.9577 199.923C52.4426 199.138 52.2455 198.186 52.4062 197.261C52.567 196.335 53.0736 195.506 53.8234 194.94C54.5732 194.375 55.5101 194.115 56.444 194.215L58.533 194.44Z"
              fill="#989898"
              style={{
                fill: "#989898",
                fillOpacity: 1,
              }}
              animate={controls}
              variants={{
                cursor: {
                  rotate: [0, -10, 0],
                  transition: {
                    duration: 0.35,
                    times: [0, 0.3, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              opacity="0.4"
              d="M41 161.5L44 165.5"
              stroke="#989898"
              style={{
                stroke: "#989898",
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              strokeWidth="3.4"
              strokeLinecap="round"
              animate={controls}
              variants={{
                cursor: {
                  scale: [1, 1.5, 1],
                  originX: 1,
                  originY: 1,
                  transition: {
                    duration: 0.35,
                    delay: 0.025,
                    times: [0, 0.3, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              opacity="0.4"
              d="M52.5 158.5L53 161.5"
              stroke="#989898"
              style={{
                stroke: "#989898",
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              strokeWidth="3.4"
              strokeLinecap="round"
              animate={controls}
              variants={{
                cursor: {
                  scale: [1, 1.5, 1],
                  originX: 1,
                  originY: 1,
                  transition: {
                    duration: 0.35,
                    delay: 0.025,
                    times: [0, 0.3, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              opacity="0.4"
              d="M63.5 161L63 162.5"
              stroke="#989898"
              style={{
                stroke: "#989898",
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              strokeWidth="3.4"
              strokeLinecap="round"
              animate={controls}
              variants={{
                cursor: {
                  scale: [1, 1.5, 1],
                  originX: 1,
                  originY: 1,
                  transition: {
                    duration: 0.35,
                    delay: 0.025,
                    times: [0, 0.3, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />
          </motion.g>

          <motion.g
            filter="url(#filter5_i_5_45)"
            className="cursor-pointer"
            onClick={() => controls.start("bulb")}
          >
            <motion.path
              d="M367.27 21.417C364.953 12.057 377.928 7.24601 382.834 15.547C385.807 20.577 392.917 21.227 396.655 16.735L400.778 11.78C408.999 1.90001 425.041 8.67801 423.688 21.46L423.01 27.87C422.395 33.681 427.817 38.325 433.497 36.95C442.868 34.682 448.462 47.339 440.137 52.202C435.005 55.2 434.546 62.442 439.257 66.064L444.911 70.411C455.657 78.672 448.411 95.823 434.997 93.877L427.939 92.854C422.058 92.001 417.186 97.378 418.614 103.147C420.93 112.506 407.956 117.318 403.049 109.018C400.076 103.987 392.966 103.337 389.228 107.829L385.105 112.783C376.884 122.663 360.842 115.885 362.195 103.104L362.873 96.694C363.488 90.882 358.066 86.238 352.386 87.614C343.015 89.881 337.421 77.224 345.746 72.361C350.878 69.363 351.337 62.122 346.626 58.5L340.972 54.153C330.226 45.891 337.472 28.741 350.886 30.686L357.944 31.71C363.825 32.563 368.697 27.186 367.27 21.417Z"
              fill="#F8F8F8"
              style={{
                fill: "#F8F8F8",
                fillOpacity: 1,
              }}
            />

            <motion.g
              animate={controls}
              variants={{
                bulb: {
                  rotate: [0, -5, 0, -5, 0],
                  originX: 0.5,
                  originY: 0.8,
                  transition: {
                    duration: 0.7,
                    times: [0, 0.5, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            >
              <motion.path
                d="M398.992 49.369C405.4 52.077 408.133 59.696 404.942 65.878C404.022 67.6622 402.586 69.1281 400.821 70.085L399.881 70.595C397.764 71.741 396.1 73.5735 395.163 75.791L394.845 76.543C394.725 76.8258 394.541 77.0764 394.306 77.2743C394.071 77.4722 393.793 77.6119 393.494 77.682C391.411 78.1682 389.227 77.9816 387.256 77.149C385.285 76.3165 383.629 74.8807 382.525 73.048C382.367 72.7847 382.272 72.4877 382.251 72.1811C382.229 71.8746 382.28 71.5672 382.399 71.284L382.717 70.532C383.654 68.3144 383.808 65.8439 383.154 63.527L382.864 62.498C382.32 60.5657 382.37 58.5144 383.008 56.611C385.216 50.014 392.583 46.661 398.992 49.369ZM398.776 55.476C398.381 55.2016 397.895 55.0921 397.421 55.171C396.947 55.2498 396.523 55.5107 396.238 55.8981C395.954 56.2855 395.832 56.7687 395.898 57.2446C395.965 57.7206 396.215 58.1517 396.595 58.446L396.776 58.59C397.213 58.9653 397.535 59.4554 397.707 60.0047C397.88 60.5541 397.894 61.1407 397.75 61.698C397.689 61.9321 397.674 62.1759 397.707 62.4156C397.74 62.6553 397.82 62.8861 397.943 63.0949C398.189 63.5166 398.594 63.8229 399.067 63.9465C399.539 64.0701 400.042 64.0008 400.463 63.7539C400.885 63.507 401.191 63.1028 401.315 62.63C401.657 61.3204 401.597 59.9384 401.144 58.663C400.692 57.3875 399.867 56.2773 398.776 55.476Z"
                fill="#989898"
                style={{
                  fillOpacity: 1,
                }}
                initial={{ fill: "#989898" }}
                variants={{
                  bulb: {
                    fill: [
                      "#989898",
                      "#B8B800",
                      "#989898",
                      "#B8B800",
                      "#989898",
                    ],
                    transition: {
                      duration: 0.7,
                      times: [0, 0.8, 1],
                      ease: "easeInOut",
                    },
                  },
                }}
              />
              <motion.path
                d="M381.778 76.868C381.251 76.283 380.24 76.382 379.933 77.107L379.139 78.987C378.216 81.175 380.254 84.125 383.69 85.577C387.127 87.029 390.663 86.432 391.587 84.245L391.596 84.222L392.379 82.368C392.685 81.643 392.051 80.848 391.265 80.878C389.488 80.943 387.719 80.6155 386.083 79.919C384.442 79.2296 382.972 78.1881 381.778 76.868Z"
                fill="#989898"
                style={{
                  fillOpacity: 1,
                }}
                initial={{ fill: "#989898" }}
                variants={{
                  bulb: {
                    transition: {
                      duration: 0.7,
                      times: [0, 0.5, 1],
                      ease: "easeInOut",
                    },
                  },
                }}
              />
            </motion.g>

            <motion.path
              opacity="0.5"
              d="M376.5 53L377 53.5"
              style={{
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={controls}
              initial={{
                stroke: "#989898",
              }}
              variants={{
                bulb: {
                  stroke: ["#989898", "#B8B800", "#989898"],
                  scale: [1, 3, 1],
                  originX: 1,
                  originY: 1,
                  transition: {
                    duration: 0.7,
                    times: [0, 0.5, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              opacity="0.5"
              d="M382 44.5L382.75 45.5"
              style={{
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={controls}
              initial={{
                stroke: "#989898",
              }}
              variants={{
                bulb: {
                  stroke: ["#989898", "#B8B800", "#989898"],
                  scale: [1, 3, 1],
                  originX: 1,
                  originY: 1,
                  transition: {
                    duration: 0.7,
                    delay: 0.05,
                    times: [0, 0.5, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              opacity="0.5"
              d="M391.5 39L391.9 42"
              style={{
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={controls}
              initial={{
                stroke: "#989898",
              }}
              variants={{
                bulb: {
                  stroke: ["#989898", "#B8B800", "#989898"],
                  scale: [1, 2, 1],
                  originX: 1,
                  originY: 1,
                  transition: {
                    duration: 0.7,
                    delay: 0.1,
                    times: [0, 0.5, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              opacity="0.5"
              d="M403.6 38.5L401.6 43.25"
              style={{
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={controls}
              initial={{
                stroke: "#989898",
              }}
              variants={{
                bulb: {
                  stroke: ["#989898", "#B8B800", "#989898"],
                  scale: [1, 1.5, 1],
                  originX: 0,
                  originY: 1,
                  transition: {
                    duration: 0.7,
                    delay: 0.15,
                    times: [0, 0.5, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />
          </motion.g>

          <motion.g
            filter="url(#filter6_i_5_45)"
            className="cursor-pointer"
            onClick={() => controls.start("bars")}
          >
            <motion.path
              d="M216.154 23.607C222.817 18.896 232.023 20.377 236.871 26.94C239.17 30.0515 242.583 32.1542 246.396 32.809C254.438 34.189 259.9 41.746 258.688 49.815C258.114 53.6409 259.04 57.5408 261.273 60.7C265.984 67.362 264.503 76.568 257.94 81.417C254.829 83.7161 252.726 87.1283 252.071 90.941C250.691 98.983 243.134 104.446 235.065 103.233C231.239 102.659 227.339 103.585 224.18 105.818C217.518 110.529 208.311 109.048 203.463 102.485C201.164 99.3735 197.751 97.2708 193.938 96.616C185.896 95.236 180.434 87.679 181.646 79.61C182.22 75.7841 181.294 71.8842 179.061 68.725C174.35 62.063 175.832 52.857 182.395 48.009C185.506 45.7097 187.609 42.2971 188.264 38.484C189.643 30.442 197.201 24.979 205.27 26.192C209.096 26.766 212.995 25.8399 216.154 23.607Z"
              fill="#F8F8F8"
              style={{
                fill: "#F8F8F8",
                fillOpacity: 1,
              }}
            />

            <motion.path
              d="M202.5 52.75L215 54.75"
              stroke="#989898"
              strokeWidth={6.2}
              strokeLinecap="round"
              style={{
                stroke: "#989898",
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              animate={controls}
              variants={{
                bars: {
                  scale: [1, 1.3, 1],
                  originX: 1,
                  originY: 1,
                  transition: {
                    duration: 1,
                    delay: 0.1,
                    times: [0, 0.3, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              d="M212 64.25L213.5 64.5"
              stroke="#989898"
              strokeWidth={6.2}
              strokeLinecap="round"
              style={{
                stroke: "#989898",
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              animate={controls}
              variants={{
                bars: {
                  scale: [1, 7, 1],
                  originX: 1,
                  originY: 1,
                  transition: {
                    duration: 1,
                    delay: 0.3,
                    times: [0, 0.4, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              d="M205.5 73L212 74"
              stroke="#989898"
              strokeWidth={6.2}
              strokeLinecap="round"
              style={{
                stroke: "#989898",
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              animate={controls}
              variants={{
                bars: {
                  scale: [1, 0.5, 1],
                  originX: 1,
                  originY: 1,
                  transition: {
                    duration: 1,
                    delay: 0.2,
                    times: [0, 0.5, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              opacity="0.4"
              d="M228 57L231 57.5"
              stroke="#989898"
              strokeWidth={6.2}
              strokeLinecap="round"
              style={{
                stroke: "#989898",
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              animate={controls}
              variants={{
                bars: {
                  scale: [1, 2, 1],
                  originX: 0,
                  originY: 0,
                  transition: {
                    duration: 1,
                    delay: 0.3,
                    times: [0, 0.5, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              opacity="0.4"
              d="M226.5 66.5L239 68.5"
              stroke="#989898"
              strokeWidth={6.2}
              strokeLinecap="round"
              style={{
                stroke: "#989898",
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              animate={controls}
              variants={{
                bars: {
                  scale: [1, 0.2, 1],
                  originX: 0,
                  originY: 0,
                  transition: {
                    duration: 1,
                    delay: 0.1,
                    times: [0, 0.4, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              opacity="0.4"
              d="M225 76.25L229 77"
              stroke="#989898"
              strokeWidth={6.2}
              strokeLinecap="round"
              style={{
                stroke: "#989898",
                strokeOpacity: 1,
                vectorEffect: "non-scaling-stroke",
              }}
              animate={controls}
              variants={{
                bars: {
                  scale: [1, 3, 1],
                  originX: 0,
                  originY: 0,
                  transition: {
                    duration: 1,
                    delay: 0.4,
                    times: [0, 0.5, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              d="M217.433 81.691L222.637 49.351"
              stroke="#989898"
              style={{
                stroke: "#989898",
                strokeOpacity: 1,
              }}
              strokeWidth="2.457"
              strokeLinecap="round"
            />
          </motion.g>

          <motion.g
            filter="url(#filter7_i_5_45)"
            onClick={() => controls.start("stopwatch")}
            className="cursor-pointer"
          >
            <motion.path
              d="M553.224 118.392C595.62 124.201 626.065 157.55 621.224 192.88C619.688 204.092 614.782 214.157 607.444 222.487C601.303 229.46 599.227 239.891 604.716 247.388L606.544 249.884C607.049 250.576 607.416 251.358 607.626 252.188C609.053 257.871 602.954 262.481 597.876 259.556L577.059 247.567C574.24 245.943 571.001 245.195 567.755 245.42L565.3 245.59C555.948 247.401 545.941 247.736 535.695 246.332C493.3 240.523 462.856 207.174 467.696 171.845C472.537 136.515 510.829 112.584 553.224 118.392Z"
              fill="#F8F8F8"
              style={{
                fill: "#F8F8F8",
                fillOpacity: 1,
              }}
            />

            <motion.circle
              opacity="0.9"
              cx="543.88"
              cy="186.54"
              r="22.93"
              fill="#989898"
              style={{
                fill: "#989898",
                fillOpacity: 1,
              }}
            />

            <motion.path
              d="M544 186L549.5 191.5"
              stroke="white"
              style={{
                stroke: "white",
                strokeOpacity: 1,
              }}
              strokeWidth="4.9"
              strokeLinecap="round"
              animate={controls}
              variants={{
                stopwatch: {
                  rotate: [0, 360],
                  originX: 0,
                  originY: 0,
                  transition: {
                    duration: 1,
                    times: [0, 0.9, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              d="M544 174V186"
              stroke="white"
              style={{
                stroke: "white",
                strokeOpacity: 1,
              }}
              strokeWidth="4.9"
              strokeLinecap="round"
              animate={controls}
              initial={{
                rotate: 10,
                originY: 1,
              }}
              variants={{
                stopwatch: {
                  rotate: [10, 370],
                  transition: {
                    duration: 0.8,
                    times: [0, 0.4, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />

            <motion.path
              opacity="0.4"
              d="M553.076 151.434C553.751 151.526 554.389 151.796 554.925 152.216C555.462 152.635 555.877 153.19 556.129 153.822C556.382 154.455 556.461 155.143 556.36 155.817C556.259 156.49 555.981 157.125 555.555 157.656L553.561 160.138C553.126 160.679 552.399 160.882 551.735 160.682C548.995 159.853 546.14 159.462 543.278 159.523C542.939 159.534 542.604 159.443 542.316 159.262C542.029 159.082 541.803 158.819 541.666 158.508L540.415 155.582C540.14 154.941 540.045 154.236 540.14 153.545C540.209 153.044 540.375 152.562 540.63 152.126C540.885 151.69 541.223 151.308 541.626 151.003C542.028 150.697 542.487 150.474 542.976 150.346C543.464 150.218 543.973 150.187 544.474 150.256L553.076 151.434Z"
              fill="#989898"
              style={{
                fill: "#989898",
                fillOpacity: 1,
              }}
            />

            <motion.path
              opacity="0.45"
              d="M570.172 166.996C570.585 167.54 570.843 168.185 570.918 168.864C570.993 169.542 570.883 170.229 570.598 170.849C570.313 171.47 569.865 172.002 569.302 172.388C568.739 172.774 568.082 173 567.4 173.041C567.371 173.043 567.341 173.036 567.315 173.022C567.289 173.008 567.268 172.987 567.253 172.962C566.696 172.006 566.081 171.085 565.411 170.205C564.743 169.323 564.022 168.483 563.251 167.689C563.231 167.668 563.217 167.642 563.211 167.614C563.204 167.585 563.206 167.556 563.215 167.528C563.438 166.883 563.833 166.311 564.356 165.872C564.879 165.434 565.511 165.145 566.185 165.038C566.859 164.931 567.55 165.008 568.183 165.263C568.817 165.517 569.369 165.938 569.782 166.482L570.172 166.996Z"
              fill="#989898"
              style={{
                fill: "#989898",
                fillOpacity: 1,
              }}
              animate={controls}
              variants={{
                stopwatch: {
                  x: [0, -3, 0],
                  y: [0, 1, 0],
                  transition: {
                    duration: 0.3,
                    times: [0, 0.3, 0.8],
                    ease: "easeInOut",
                  },
                },
              }}
            />
          </motion.g>

          <motion.g
            filter="url(#filter8_i_5_45)"
            className="cursor-pointer"
            onClick={() => controls.start("code")}
          >
            <motion.path
              d="M425.22 236.654C443.47 233.371 460.926 245.505 464.209 263.755C467.492 282.005 455.358 299.461 437.108 302.743L408.029 307.974C401.423 309.173 394.608 308.353 388.474 305.623C388.144 306.322 387.713 306.968 387.195 307.542C384.269 310.778 380.352 312.951 376.058 313.723L374.305 314.039C372.387 314.383 370.832 312.494 371.539 310.678L372.156 309.098C373.034 306.847 373.272 304.398 372.844 302.02L369.04 280.873C365.757 262.623 377.891 245.167 396.141 241.884L425.22 236.654Z"
              fill="#F8F8F8"
              style={{
                fill: "#F8F8F8",
                fillOpacity: 1,
              }}
            />

            <motion.path
              d="M400.256 282.746L392.235 277.171C392.047 277.04 391.953 276.975 391.907 276.888C391.865 276.812 391.85 276.725 391.862 276.639C391.875 276.542 391.941 276.448 392.071 276.259L397.646 268.239M429.885 262.44L437.905 268.015C438.093 268.146 438.188 268.212 438.234 268.298C438.276 268.374 438.291 268.461 438.279 268.547C438.266 268.645 438.2 268.739 438.069 268.927L432.494 276.948M423.806 261.037L422.449 281.25"
              stroke="#989898"
              style={{
                stroke: "#989898",
                strokeOpacity: 1,
              }}
              strokeWidth="2.457"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <motion.path
              opacity="0.4"
              d="M402.628 268.175C402.513 267.54 402.525 266.889 402.662 266.258C402.8 265.627 403.06 265.03 403.428 264.5C403.797 263.971 404.266 263.518 404.809 263.17C405.352 262.822 405.959 262.584 406.594 262.47L409.817 261.89C410.452 261.776 411.103 261.788 411.734 261.925C412.364 262.062 412.962 262.323 413.492 262.691C414.021 263.059 414.473 263.528 414.822 264.071C415.171 264.614 415.409 265.221 415.523 265.856L417.843 278.751C418.073 280.034 417.785 281.355 417.041 282.425C416.298 283.495 415.159 284.226 413.877 284.457L410.653 285.037C409.37 285.267 408.049 284.979 406.979 284.235C405.909 283.492 405.178 282.353 404.947 281.071L402.628 268.175Z"
              fill="#989898"
              style={{
                fill: "#989898",
                fillOpacity: 1,
              }}
              animate={controls}
              variants={{
                code: {
                  opacity: [0.4, 1, 0.4, 1, 0.4],
                  transition: {
                    duration: 1,
                    times: [0, 0.25, 0.5, 0.75, 1],
                    ease: "easeInOut",
                  },
                },
              }}
            />
          </motion.g>
        </motion.g>
      </motion.g>

      <defs>
        <filter
          id="filter0_i_5_45"
          x="163.99"
          y="145.236"
          width="182.219"
          height="132.54"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="6.551" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0"
          />
          <feBlend
            mode="normal"
            in2="shape"
            result="effect1_innerShadow_5_45"
          />
        </filter>

        <filter
          id="filter1_i_5_45"
          x="192.513"
          y="284.077"
          width="18.8358"
          height="18.8358"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="6.551" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0"
          />
          <feBlend
            mode="normal"
            in2="shape"
            result="effect1_innerShadow_5_45"
          />
        </filter>

        <filter
          id="filter2_i_5_45"
          x="180.016"
          y="309.094"
          width="9.8269"
          height="9.82703"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="6.551" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0"
          />
          <feBlend
            mode="normal"
            in2="shape"
            result="effect1_innerShadow_5_45"
          />
        </filter>

        <filter
          id="filter3_i_5_45"
          x="281.444"
          y="219.527"
          width="16.3796"
          height="17.1976"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="-0.819" />
          <feGaussianBlur stdDeviation="0.409" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1 0 0 0 0 0.745098 0 0 0 0 0.145098 0 0 0 0.12 0"
          />
          <feBlend
            mode="normal"
            in2="shape"
            result="effect1_innerShadow_5_45"
          />
        </filter>

        <filter
          id="filter4_i_5_45"
          x="0.129028"
          y="123.32"
          width="124.969"
          height="118.764"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="6.551" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0"
          />
          <feBlend
            mode="normal"
            in2="shape"
            result="effect1_innerShadow_5_45"
          />
        </filter>

        <filter
          id="filter5_i_5_45"
          x="335.785"
          y="7.05798"
          width="114.313"
          height="110.447"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="6.551" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0"
          />
          <feBlend
            mode="normal"
            in2="shape"
            result="effect1_innerShadow_5_45"
          />
        </filter>

        <filter
          id="filter6_i_5_45"
          x="176.309"
          y="20.8544"
          width="87.7169"
          height="87.7162"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="6.551" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0"
          />
          <feBlend
            mode="normal"
            in2="shape"
            result="effect1_innerShadow_5_45"
          />
        </filter>

        <filter
          id="filter7_i_5_45"
          x="467.19"
          y="117.523"
          width="154.54"
          height="142.939"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="6.551" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0"
          />
          <feBlend
            mode="normal"
            in2="shape"
            result="effect1_innerShadow_5_45"
          />
        </filter>

        <filter
          id="filter8_i_5_45"
          x="368.504"
          y="236.118"
          width="96.2413"
          height="77.962"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="6.551" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0"
          />
          <feBlend
            mode="normal"
            in2="shape"
            result="effect1_innerShadow_5_45"
          />
        </filter>

        <clipPath id="clip0_5_45">
          <motion.rect
            width="622"
            height="319"
            fill="white"
            style={{ fill: "white", fillOpacity: 1 }}
          />
        </clipPath>
      </defs>
    </motion.svg>
  );
}
