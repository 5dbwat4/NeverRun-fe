<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import Loading from "./components/loading.vue";
import posterUrl from "@/assets/poster.webp";
import { routeLoading } from "@/router";

const showRouteLoading = ref(false);
let loadingTimer: number | undefined;

watch(routeLoading, (loading) => {
  window.clearTimeout(loadingTimer);
  if (loading) {
    loadingTimer = window.setTimeout(() => {
      showRouteLoading.value = true;
    }, 100);
  } else {
    showRouteLoading.value = false;
  }
});

onBeforeUnmount(() => {
  window.clearTimeout(loadingTimer);
});

const stars = ref<number | null>(null);
const forks = ref<number | null>(null);

async function fetchGithubStats() {
  try {
    const response = await fetch(
      "https://api.github.com/repos/5dbwat4/neverrun-fe",
    );
    if (!response.ok) {
      return;
    }

    const payload = (await response.json()) as {
      stargazers_count?: number;
      forks_count?: number;
    };

    stars.value = payload.stargazers_count ?? 0;
    forks.value = payload.forks_count ?? 0;
  } catch {
    stars.value = null;
    forks.value = null;
  }
}

onMounted(() => {
  void fetchGithubStats();
});
</script>

<template>
  <UApp>
    <Transition name="loading-bar">
      <div v-if="showRouteLoading" class="fixed top-0 inset-x-0 z-50">
        <UProgress :model-value="null" size="sm" color="primary" />
      </div>
    </Transition>
    <main class="min-h-screen px-5 pt-12 pb-16 bg-ns-bg text-ns-text transition-colors duration-300">
      <section class="w-[min(980px,100%)] mx-auto mb-[1.3rem] flex justify-between gap-4 items-start max-[860px]:flex-col">
        <div>
          <h1 class="text-4xl m-0 font-monomakh">NeverRun</h1>
          <p class="font-dm-sans my-[0.2rem]">Tired of the iOS lock-in of RealRun? Then switch to NeverRun.</p>
          <p class="flex gap-2 items-center flex-wrap">
            <router-link to="/" class="text-ns-link no-underline hover:text-ns-text-strong hover:underline transition-colors duration-200">Run</router-link>
            <span>|</span>
            <router-link to="/manage" class="text-ns-link no-underline hover:text-ns-text-strong hover:underline transition-colors duration-200">Manage</router-link>
            <span>|</span>
            <router-link to="/about" class="text-ns-link no-underline hover:text-ns-text-strong hover:underline transition-colors duration-200">About</router-link>
            <span>|</span>
            <a
              href="https://github.com/5dbwat4/neverrun-fe"
              target="_blank"
              rel="noopener noreferrer"
               class="text-ns-link no-underline hover:text-ns-text-strong hover:underline transition-colors duration-200"
              >GitHub
              <span class="repo-stats">
                <span>
                  <UIcon name="i-lucide-star" />
                  {{ stars ?? "-" }}
                </span>
                <span>
                  <UIcon name="i-lucide-git-fork" />
                  {{ forks ?? "-" }}
                </span>
              </span>
            </a>
          </p>
        </div>

        <div class="flex gap-2.5 items-center">
          <UColorModeButton color="neutral" />
        </div>
      </section>

      <div class="w-[min(980px,100%)] mx-auto">
        <RouterView v-slot="{ Component }">
          <template v-if="Component">
            <Transition name="fade" mode="out-in">
              <KeepAlive>
                <Suspense>
                  <component :is="Component"></component>
                  <template #fallback>
                    <Loading />
                  </template>
                </Suspense>
              </KeepAlive>
            </Transition>
          </template>
        </RouterView>
      </div>

      <section class="w-[min(980px,100%)] mx-auto mt-10">
        <UAlert
          icon="i-lucide-info"
          variant="subtle"
          color="warning"
          title="严正声明"
        >
          <template #description>
            <p class="m-0 mb-3 font-dm-sans">
              设计上，本项目不具有任何真实体育打卡的能力，任何使用此项目后“浙大体艺”平台上打卡次数变化的情况均与本项目<b>无因果性且无关</b>。如果您认为自己没有跑步但“浙大体艺”平台上打卡次数异常增加，则<b>可能系由“浙大体艺”平台bug导致，也可能是您在对应时间曾真实参加课外锻炼长跑但您忘记了</b>。需要注意的是，对于“浙大体艺”应用本身，有很多情况可能导致异常的跑步记录，例如运动时开启了省电模式可能导致传感器海拔为零；不同的设备反馈的传感器数据和路径点数据情况亦有差异。值得强调的是，本项目不具备虚拟定位能力，亦不会以任何形式运行“浙大体艺”应用，亦不存在任何“刷机”行为，亦不是“找人替跑”类行为的撮合平台或实施平台。
            </p>
          </template>
        </UAlert>
      </section>

      <section class="w-[min(980px,100%)] mx-auto mt-10">
        <UAlert
          icon="i-lucide-info"
          variant="subtle"
          color="info"
          title="建议师傅们错峰跑步"
        >
          <template #description>
            <p class="m-0 mb-3 font-dm-sans">
              浙大体艺并发较大时会爆炸，体现为<code>code=500服务器内部错误</code>，在晚间尤其明显，建议大家考虑上午/中午跑步，以免浙大体艺耽误您的打卡。
            </p>
            <img
              :src="posterUrl"
              alt="meme"
              class="block w-full max-w-[300px] mx-auto rounded-xl shadow-lg"
            />
          </template>
        </UAlert>
      </section>
    </main>
  </UApp>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.loading-bar-enter-active,
.loading-bar-leave-active {
  transition: opacity 0.2s ease;
}

.loading-bar-enter-from,
.loading-bar-leave-to {
  opacity: 0;
}
</style>


<style lang="css" scoped>


.repo-name {
  margin: 0;
  font-size: 0.82rem;
  color: var(--ns-text-strong);
}

.repo-stats {
  margin: 0;
  display: inline-flex;
  gap: 0.8rem;
  font-size: 1rem;
  color: var(--ns-muted);
}

.repo-stats span {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}


</style>