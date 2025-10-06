@servers([ 'dev_server' => ['forge@110.173.135.33'], 'production_server' => ['forge@110.173.132.45'] ])

@setup
    $repoLink = 'git@gitlab.com:zamanLtd/frontend/fincar.git';
    $branchName = $branch ?? 'develop';

    $envFilesDir        = '/home/forge/fincar-front';
    $activeReleaseDir   = '/home/forge/fincar-front/current';
    $projectReleasesDir = '/home/forge/fincar-front/releases';
    $upcomingRlsDir     = '/home/forge/fincar-front/releases/fc-front-release-' . date('YmdHis');
@endsetup

@story('deploy_dev', ['on' => ['dev_server']])
    get_pushed_project
    set_symlinks_to_current_release
    install_dependencies
    remove_old_releases
    restart_supervisor
@endstory

@story('deploy_prod', ['on' => ['production_server']])
    get_pushed_project
    set_symlinks_to_current_release
    install_dependencies
    remove_old_releases
    restart_supervisor
@endstory

@task('get_pushed_project')
    echo 'Bringing new release from git'
    [ -d {{ $projectReleasesDir }} ] || mkdir {{ $projectReleasesDir }}
    git clone --depth 1 {{ $repoLink }} --branch={{ $branchName }} {{ $upcomingRlsDir }}
@endtask

@task('install_dependencies')
    echo 'Installing dependencies'
    cd {{ $upcomingRlsDir }}
    /home/forge/.local/share/pnpm/pnpm install
    npm run build
@endtask

@task('set_symlinks_to_current_release')
    echo "Updating symlink"
    ln -nfs {{ $upcomingRlsDir }} {{ $activeReleaseDir  }}
    ln -nfs {{ $envFilesDir  }}/.env {{ $upcomingRlsDir }}/.env
@endtask

@task('restart_supervisor')
    echo "Restart supervisor"
    sudo supervisorctl restart all
@endtask

@task('remove_old_releases')
    # Delete all releases other than 3 most recent ones
    cd {{ $projectReleasesDir }}
    ls -dt {{ $projectReleasesDir }}/* | tail -n +4 | xargs  rm -rf;
@endtask

@task('rollback')
    cd {{ $projectReleasesDir }}
    ln -nfs {{ $projectReleasesDir }}/$(find . -maxdepth 1 -name "fc-release-20*" | sort  | tail -n 2 | head -n1) {{ $activeReleaseDir }}
    echo 'Successfully rolled back'
@endtask