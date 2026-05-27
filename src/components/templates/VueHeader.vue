<template>
	<header class="d-flex justify-content-center px-lg-0" id="top">
		<div class="container-fluid container-lg">
			<div class="row d-flex justify-content-between align-items-center px-md-0 head__main py-2 mx-2 mx-lg-0">
				<div class="d-flex col-8 col-md-3 justify-content-center px-0">
					<a href="/" class="logo__full font-bold">
						ЛОГО
					</a>
				</div>
				<div class="d-md-flex justify-content-end align-items-center col-4 col-md-9 pr-0">
					<nav class="d-md-flex justify-content-end align-items-center" id="navblock">
						<ul class="navul d-flex justify-content-between pl-0 mb-1">
							<li class="ml-lg-3 ml-md-2">
								<a href="#" class="navul__link font-bold" @click="$root.smoothScroll('experience')">
									Опыт работы
								</a>
							</li>
							<li class="ml-lg-3 ml-md-2">
								<a class="navul__link font-bold" href="#" @click="$root.smoothScroll('education')">
									Образование
								</a>
							</li>
							<li class="ml-lg-3 ml-md-2">
								<a class="navul__link font-bold" href="#" @click="$root.smoothScroll('courses')">
									Проф.переподготовка
								</a>
							</li>
							<li class="ml-lg-3 ml-md-2">
								<a class="navul__link font-bold" href="#" @click="$root.smoothScroll('addinfo')">
									Доп.сведения
								</a>
							</li>
							<li class="ml-lg-3 ml-md-2">
								<a class="navul__link font-bold" href="#" @click="$root.smoothScroll('recs')">
									Рекомендации
								</a>
							</li>
						</ul>
							<!-- 					<div class="cursor-point ml-4">
							<i class="fas fa-search fa-lg"></i>
						</div> -->
					</nav>
					<div v-if="$root.sidemenu==false" class="burger ta-right pr-0" @click="$root.toggleMenu(true)">
						<i class="fas fa-bars fa-2x"/>
					</div>
					<div v-else-if="$root.sidemenu==true" class="burger ta-right pr-0" @click="$root.toggleMenu(false)">
						<i class="fas fa-times fa-2x burger_times"/>
					</div>
				</div>
			</div>
		</div>
	</header>
</template>